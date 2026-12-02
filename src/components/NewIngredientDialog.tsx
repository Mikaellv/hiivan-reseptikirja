import { useEffect, useRef, useState, type FormEvent } from "react";
import Hiiva from "./Hiiva";
import IngredientInput from "./IngredientInput";
import { useStore } from "../lib/store";
import { cleanName, resolve } from "../lib/graph";
import { FAMILY_LABELS } from "../data/ingredients";
import type { Family } from "../types";
import "../editor.css";

interface Props {
  name?: string;
  onDone: (canonicalName: string) => void;
  onCancel: () => void;
}

const FAMILIES = Object.keys(FAMILY_LABELS) as Family[];

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * The base form of a name as it was typed in a recipe: "yuzumarmeladia" gives "yuzumarmeladi",
 * "marjat" gives "marja". Only the simplest endings are stripped; the baker can still edit the name.
 */
export function baseForm(raw: string): string {
  const cleaned = cleanName(raw);
  if (/[aä]$/.test(cleaned)) {
    const rest = cleaned.slice(0, -1);
    if (rest.length >= 5 && rest.endsWith("i")) return rest;
  }
  if (cleaned.endsWith("t")) {
    const rest = cleaned.slice(0, -1);
    if (rest.length >= 5) return rest;
  }
  return cleaned;
}

/** Teaches the catalogue a new ingredient: its family and three ingredients it goes with. */
export default function NewIngredientDialog({ name: initialName, onDone, onCancel }: Props) {
  const { catalog, addIngredient } = useStore();
  // Prefilled with the base form. The typed form is shown as a hint.
  const suggested = initialName ? baseForm(initialName) : "";
  const typedForm = initialName ? cleanName(initialName) : "";
  const [name, setName] = useState(suggested);
  const [family, setFamily] = useState<Family>("muu");
  const [staple, setStaple] = useState(false);
  const [pairs, setPairs] = useState<string[]>(["", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLFormElement>(null);

  // Declared first: remembers what had focus, and gives it back when the dialog closes.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => previous?.focus();
  }, []);

  useEffect(() => {
    nameInput.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
        return;
      }
      const box = dialogRef.current;
      if (e.key !== "Tab" || !box) return;
      // Tab cycles inside the dialog only.
      const items = Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && box.contains(active);
      if (e.shiftKey && (!inside || active === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || active === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);


  const cleaned = cleanName(name);
  const resolvedPairs = pairs.map((p) => (p.trim() ? resolve(catalog, p) : null));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!cleaned) {
      setError("Anna aineen nimi.");
      return;
    }
    const known = resolve(catalog, cleaned);
    if (known) {
      setError(`Tämä aines tunnetaan jo nimellä ${known}. Ei tarvitse lisätä.`);
      return;
    }
    if (resolvedPairs.some((r) => r === null)) {
      setError("Kaikki kolme ainesta pitää tunnistaa.");
      return;
    }
    const picked = resolvedPairs as string[];
    if (new Set(picked).size !== picked.length) {
      setError("Kolme ainesta pitää olla eri aineita.");
      return;
    }
    addIngredient({ name: cleaned, family, aliases: [], staple }, picked);
    onDone(cleaned);
  }

  return (
    <div className="modal-backdrop">
      <form
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-ing-title"
        onSubmit={submit}
      >
        <h2 id="new-ing-title">Uusi aines{suggested ? `: ${suggested}` : ""}</h2>
        <div className="speech">
          <div className="speech__cat">
            <Hiiva mood="thinking" size={88} />
          </div>
          <div className="speech-bubble">En tunne tätä. Kerro kolme ainesta, joiden kanssa se sopii, niin opin.</div>
        </div>

        <div className="field">
          <label htmlFor="new-ing-name">Nimi</label>
          <input
            id="new-ing-name"
            type="text"
            ref={nameInput}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {typedForm && typedForm !== suggested ? (
            <p className="ing-hint">Kirjoitit "{typedForm}". Muokkaa nimeä, jos tarvitset muodon.</p>
          ) : null}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="new-ing-family">Ryhmä</label>
            <select id="new-ing-family" value={family} onChange={(e) => setFamily(e.target.value as Family)}>
              {FAMILIES.map((f) => (
                <option key={f} value={f}>
                  {FAMILY_LABELS[f]}
                </option>
              ))}
            </select>
          </div>
          <label className="check">
            <input type="checkbox" checked={staple} onChange={(e) => setStaple(e.target.checked)} />
            Perusaine (ei makuehdotuksiin)
          </label>
        </div>

        <fieldset className="ed-fieldset">
          <legend className="field-label">Sopii yhteen</legend>
          {pairs.map((value, i) => {
            const hit = resolvedPairs[i];
            return (
              <div className="field" key={i}>
                <IngredientInput
                  value={value}
                  placeholder={`Aines ${i + 1}`}
                  ariaLabel={`Sopii yhteen ${i + 1}`}
                  onChange={(v) => setPairs((prev) => prev.map((p, j) => (j === i ? v : p)))}
                />
                {value.trim() ? (
                  hit ? (
                    <p className="ing-hint">→ {hit}</p>
                  ) : (
                    <p className="ing-hint ing-hint--unknown">Tuntematon</p>
                  )
                ) : null}
              </div>
            );
          })}
        </fieldset>

        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : null}

        <div className="modal__actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Peruuta
          </button>
          <button type="submit" className="btn btn-primary">
            Tallenna aines
          </button>
        </div>
      </form>
    </div>
  );
}
