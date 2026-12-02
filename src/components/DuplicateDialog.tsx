import { useEffect, useRef } from "react";
import type { Duplicate } from "../lib/duplicates";
import { navigate } from "../lib/router";
import "../editor.css";

interface Props {
  matches: Duplicate[];
  onSaveAnyway: () => void;
  onCancel: () => void;
}

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Lists saved recipes that look like the one being saved. Nothing is blocked. */
export default function DuplicateDialog({ matches, onSaveAnyway, onCancel }: Props) {
  const firstButton = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Declared first: remembers what had focus, and gives it back when the dialog closes.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => previous?.focus();
  }, []);

  useEffect(() => {
    firstButton.current?.focus();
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

  return (
    <div className="modal-backdrop">
      <div ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="dup-title">
        <h2 id="dup-title">Onko tämä jo kirjassa?</h2>
        <p className="small muted">
          Kirjassa on jo reseptejä, jotka näyttävät samalta. Voit avata ne tai tallentaa tämän silti.
        </p>
        <ul className="dup-list">
          {matches.map((m, index) => (
            <li key={m.recipe.id}>
              <p>
                <strong>{m.recipe.title}</strong>
                <span className="badge">{m.reason}</span>
              </p>
              <button
                type="button"
                className="btn btn-soft btn-small"
                ref={index === 0 ? firstButton : undefined}
                onClick={() => navigate(`/resepti/${m.recipe.id}`)}
              >
                Avaa resepti
              </button>
            </li>
          ))}
        </ul>
        <div className="modal__actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Peruuta
          </button>
          <button type="button" className="btn btn-primary" onClick={onSaveAnyway}>
            Tallenna silti
          </button>
        </div>
      </div>
    </div>
  );
}
