import { useEffect, useMemo, useRef, useState } from "react";
import DuplicateDialog from "../components/DuplicateDialog";
import Hiiva from "../components/Hiiva";
import HiivaSpeech from "../components/HiivaSpeech";
import IngredientInput from "../components/IngredientInput";
import NewIngredientDialog from "../components/NewIngredientDialog";
import { findDuplicates, type Duplicate } from "../lib/duplicates";
import { categoriesFor, flavoursFor, tasteLabel } from "../lib/constants";
import { cleanName, resolve, suggest } from "../lib/graph";
import { parseNumber } from "../lib/format";
import { navigate } from "../lib/router";
import { newId, useStore } from "../lib/store";
import { ingredientsToText, parseIngredients, UNITS } from "../lib/parse";
import type { Ingredient, Recipe, Taste } from "../types";
import "../editor.css";

interface Props {
  id?: string;
}

/** One ingredient row as typed. The amount stays text so that "0,5" and an empty field work while typing. */
interface Row {
  key: number;
  name: string;
  amount: string;
  unit: string;
  isFlour: boolean;
  group: string;
}

type Mode = "rows" | "text";
type Flow = "ingredients" | "duplicates" | null;

const TEXT_HELP = `Taikina:
500 g vehnäjauho*
2 kpl kananmuna
- suola

Täyte:
200 g voi

* jauho, jolle lasketaan leipurin prosentit`;

let rowCounter = 0;
const nextKey = () => ++rowCounter;

function emptyRow(): Row {
  return { key: nextKey(), name: "", amount: "", unit: "", isFlour: false, group: "" };
}

function toRow(ing: Ingredient): Row {
  return {
    key: nextKey(),
    name: ing.name,
    amount: ing.amount === null ? "" : String(ing.amount).replace(".", ","),
    unit: ing.amount === null ? "" : ing.unit,
    isFlour: ing.isFlour,
    group: ing.group ?? "",
  };
}

function badAmount(row: Row): boolean {
  return row.amount.trim() !== "" && parseNumber(row.amount) === null;
}

/** Rows to ingredients. A line without amount never keeps a unit, so "- g voi" cannot appear. */
function rowsToIngredients(rows: Row[]): Ingredient[] {
  return rows.map((r) => {
    const amount = parseNumber(r.amount);
    return {
      name: r.name.trim(),
      amount,
      unit: amount === null ? "" : r.unit,
      isFlour: r.isFlour,
      group: r.group.trim() || null,
    };
  });
}


export default function RecipeEdit({ id }: Props) {
  const store = useStore();
  if (id) {
    const original = store.getRecipe(id);
    if (!original) {
      return (
        <div className="page">
          <section className="card empty">
            <Hiiva mood="idle" size={120} />
            <p>En löytänyt tätä reseptiä.</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate("/reseptit")}>
              Selaa reseptejä
            </button>
          </section>
        </div>
      );
    }
    return <EditorForm key={id} original={original} />;
  }
  return <EditorForm key="new" />;
}

function EditorForm({ original }: { original?: Recipe }) {
  const store = useStore();
  const { catalog, graph } = store;

  const [recipeId] = useState(() => original?.id ?? newId());
  const [title, setTitle] = useState(original?.title ?? "");
  const [description, setDescription] = useState(original?.description ?? "");
  const [taste, setTaste] = useState<Taste>(original?.taste ?? "sweet");
  const [category, setCategory] = useState(original?.category ?? categoriesFor("sweet")[0]);
  const [flavours, setFlavours] = useState<string[]>(original?.flavours ?? []);
  const [flavourDraft, setFlavourDraft] = useState("");
  const [servings, setServings] = useState(original?.servings ?? "");
  const [steps, setSteps] = useState<string[]>(original?.steps ?? []);

  const [mode, setMode] = useState<Mode>("rows");
  const [rows, setRows] = useState<Row[]>(() => (original ? original.ingredients.map(toRow) : [emptyRow()]));
  const [text, setText] = useState("");
  // Unknown names the baker has taught the catalogue, keyed by cleaned name, to the canonical name.
  const [renames, setRenames] = useState<Record<string, string>>({});

  const [flow, setFlow] = useState<Flow>(null);
  const [dups, setDups] = useState<Duplicate[]>([]);
  const [error, setError] = useState<string | null>(null);
  const committed = useRef(false);

  function applyRename(name: string): string {
    return renames[cleanName(name)] ?? name;
  }

  // Ingredients as they will be saved, recomputed on every render from the current catalogue.
  const ingredients: Ingredient[] = useMemo(() => {
    const list = mode === "text" ? parseIngredients(text) : rowsToIngredients(rows);
    return list.filter((i) => i.name !== "").map((i) => ({ ...i, name: applyRename(i.name) }));
  }, [mode, text, rows, renames]);

  const unknownNames = useMemo(() => {
    const seen = new Map<string, string>();
    for (const ing of ingredients) {
      const key = cleanName(ing.name);
      if (key && !resolve(catalog, ing.name) && !seen.has(key)) seen.set(key, ing.name);
    }
    return [...seen.values()];
  }, [ingredients, catalog]);

  // Once every ingredient is known, check for duplicates against the current store, then save.
  useEffect(() => {
    if (flow !== "ingredients" || unknownNames.length > 0) return;
    const found = findDuplicates({ id: recipeId, title: title.trim(), ingredients }, store.recipes, store.catalog);
    if (found.length > 0) {
      setDups(found);
      setFlow("duplicates");
    } else {
      commit();
    }
    // Runs when the flow or the number of unknown names changes.
  }, [flow, unknownNames.length]);

  const categoryOptions = Array.from(new Set([...categoriesFor(taste), category]));
  const flavourOptions = Array.from(new Set([...flavoursFor(taste), ...flavours]));

  // Hiiva's suggestions: the non-staple ingredients already in the list.
  const suggestions = useMemo(() => {
    const names = new Set<string>();
    for (const ing of ingredients) {
      const hit = resolve(catalog, ing.name);
      if (hit && !catalog.items.get(hit)?.staple) names.add(hit);
    }
    return suggest(graph, catalog, [...names], 8);
  }, [ingredients, catalog, graph]);

  function setRow(key: number, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }

  function removeRow(key: number) {
    setRows((prev) => prev.filter((r) => r.key !== key));
  }

  function addSuggestion(name: string) {
    if (mode === "text") {
      setText((prev) => (prev.trim() ? `${prev.replace(/\s+$/, "")}\n- ${name}` : `- ${name}`));
    } else {
      setRows((prev) => [...prev, { ...emptyRow(), name }]);
    }
  }

  function toggleMode() {
    if (mode === "rows") {
      setText(ingredientsToText(ingredients));
      setMode("text");
    } else {
      setRows(parseIngredients(text).map(toRow));
      setMode("rows");
    }
  }

  function changeTaste(next: Taste) {
    // Keep the category if it fits the new taste, otherwise start from its first one.
    const options = categoriesFor(next);
    setTaste(next);
    if (!options.includes(category)) setCategory(options[0]);
  }

  function toggleFlavour(name: string) {
    setFlavours((prev) => (prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]));
  }

  function addCustomFlavour() {
    const value = flavourDraft.trim();
    if (value && !flavours.includes(value)) setFlavours((prev) => [...prev, value]);
    setFlavourDraft("");
  }

  function startSave() {
    setError(null);
    if (!title.trim()) {
      setError("Anna reseptille nimi.");
      return;
    }
    const bad = mode === "rows" ? rows.find(badAmount) : undefined;
    if (bad) {
      setError(`Määrä ei ole luku: ${bad.name.trim() || "rivi"}. Käytä numeroa, esim. 0,5.`);
      return;
    }
    if (ingredients.length === 0) {
      setError("Lisää vähintään yksi raaka-aine.");
      return;
    }
    committed.current = false;
    setFlow("ingredients");
  }

  function commit() {
    if (committed.current) return;
    committed.current = true;
    const now = new Date().toISOString();
    const recipe: Recipe = {
      id: recipeId,
      title: title.trim(),
      description: description.trim(),
      taste,
      category,
      flavours,
      servings: servings.trim(),
      ingredients,
      steps: steps.map((s) => s.trim()).filter(Boolean),
      source: original?.source ?? null,
      // A saved copy is the baker's own, even when it replaces a built-in recipe with the same id.
      builtin: false,
      createdAt: original?.createdAt ?? now,
      updatedAt: now,
    };
    store.saveRecipe(recipe);
    try {
      sessionStorage.setItem("hiivan-reseptikirja/juhla", recipe.id);
    } catch {
      // Storage may be blocked; the celebration is optional.
    }
    navigate(`/resepti/${recipe.id}`);
  }

  const pendingName = flow === "ingredients" ? unknownNames[0] : undefined;
  const hasNamed = ingredients.length > 0;

  return (
    <>
      <form
        className="page edit-page"
        onSubmit={(e) => {
          e.preventDefault();
          if (flow === null) startSave();
        }}
        onKeyDown={(e) => {
          // Enter in a single-line field must not save the recipe. Textareas keep their newlines.
          if (e.key === "Enter" && e.target instanceof HTMLInputElement) e.preventDefault();
        }}
      >
        <header className="page-head">
          <h1>{original ? "Muokkaa reseptiä" : "Uusi resepti"}</h1>
        </header>

        <section className="card">
          <div className="field">
            <label htmlFor="ed-title">Nimi</label>
            <input id="ed-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="field">
            <label htmlFor="ed-description">Kuvaus</label>
            <textarea
              id="ed-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <span className="field-label">Maku</span>
              <div className="segmented" role="group" aria-label="Maku">
                {(["sweet", "salty"] as Taste[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={taste === t ? "is-on" : undefined}
                    aria-pressed={taste === t}
                    onClick={() => changeTaste(t)}
                  >
                    {tasteLabel(t)}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="ed-category">Kategoria</label>
              <select id="ed-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>
                    {c || "Valitse"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <span className="field-label">Maut</span>
            <div className="chips">
              {flavourOptions.map((f) => {
                const on = flavours.includes(f);
                return (
                  <button
                    key={f}
                    type="button"
                    className={`chip${on ? " is-on" : ""}`}
                    aria-pressed={on}
                    onClick={() => toggleFlavour(f)}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
            <div className="inline-form">
              <input
                id="ed-flavour"
                type="text"
                placeholder="Oma maku"
                aria-label="Oma maku"
                value={flavourDraft}
                onChange={(e) => setFlavourDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomFlavour();
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-soft"
                onClick={addCustomFlavour}
                disabled={!flavourDraft.trim()}
              >
                Lisää
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="ed-servings">Annos</label>
            <input
              id="ed-servings"
              type="text"
              placeholder="esim. 24 kpl"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
            />
          </div>
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Ainekset</h2>
            <button
              type="button"
              className="btn btn-soft btn-small"
              onClick={toggleMode}
            >
              {mode === "rows" ? "Muokkaa tekstinä" : "Muokkaa rivinä"}
            </button>
          </div>

          {mode === "text" ? (
            <>
              <textarea
                aria-label="Ainekset tekstinä"
                rows={10}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <pre className="ed-text-help small">{TEXT_HELP}</pre>
            </>
          ) : (
            <>
              <ul className="edit-list">
                {rows.map((row) => {
                  const shown = applyRename(row.name).trim();
                  const hit = shown ? resolve(catalog, shown) : null;
                  return (
                    <li className="edit-row" key={row.key}>
                      <div className="edit-row__main">
                        <div className="ing-field">
                          <IngredientInput
                            value={row.name}
                            placeholder="Raaka-aine"
                            ariaLabel="Raaka-aine"
                            onChange={(v) => setRow(row.key, { name: v })}
                          />
                          {shown && !hit ? (
                            <p className="ing-hint">
                              <span className="badge">uusi aines</span>
                            </p>
                          ) : null}
                          {hit && hit !== cleanName(shown) ? <p className="ing-hint">→ {hit}</p> : null}
                        </div>
                        <input
                          type="text"
                          inputMode="decimal"
                          className="amount"
                          aria-label="Määrä"
                          placeholder="määrä"
                          value={row.amount}
                          onChange={(e) => setRow(row.key, { amount: e.target.value })}
                        />
                        <select
                          aria-label="Yksikkö"
                          value={row.unit}
                          onChange={(e) => setRow(row.key, { unit: e.target.value })}
                        >
                          {Array.from(new Set([...UNITS, row.unit])).map((unit) => (
                            <option key={unit} value={unit}>
                              {unit || "–"}
                            </option>
                          ))}
                        </select>
                      </div>
                      {badAmount(row) ? (
                        <p className="ing-hint ing-hint--unknown">Määrä ei ole luku. Käytä numeroa, esim. 0,5.</p>
                      ) : null}
                      <div className="edit-row__meta">
                        <label className="check">
                          <input
                            type="checkbox"
                            checked={row.isFlour}
                            onChange={(e) => setRow(row.key, { isFlour: e.target.checked })}
                          />
                          Jauho
                        </label>
                        <input
                          type="text"
                          className="grow"
                          placeholder="Ryhmä, esim. Taikina"
                          aria-label="Ryhmä"
                          value={row.group}
                          onChange={(e) => setRow(row.key, { group: e.target.value })}
                        />
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="Poista raaka-aine"
                          onClick={() => removeRow(row.key)}
                        >
                          ×
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                className="btn btn-soft btn-block"
                onClick={() => setRows((prev) => [...prev, emptyRow()])}
              >
                + Lisää aines
              </button>
            </>
          )}
        </section>

        <section className="card">
          <h2>Vaiheet</h2>
          <ol className="edit-list">
            {steps.map((step, index) => (
              <li className="edit-row edit-row--step" key={index}>
                <span className="steps__num">{index + 1}</span>
                <div className="grow">
                  <textarea
                    rows={2}
                    placeholder="Kuvaile vaihe"
                    aria-label={`Vaihe ${index + 1}`}
                    value={step}
                    onChange={(e) => setSteps((prev) => prev.map((s, i) => (i === index ? e.target.value : s)))}
                  />
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Poista vaihe"
                  onClick={() => setSteps((prev) => prev.filter((_, i) => i !== index))}
                >
                  ×
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="btn btn-soft btn-block" onClick={() => setSteps((prev) => [...prev, ""])}>
            + Lisää vaihe
          </button>
        </section>

        <section className="card ed-suggest">
          <h2>Hiiva ehdottaa</h2>
          <HiivaSpeech mood={hasNamed ? "idle" : "thinking"}>
            {hasNamed
              ? suggestions.length > 0
                ? "Näihin sopisi vielä jotain. Napauta, niin lisään."
                : "En keksi vielä mitään. Lisää ainekset, niin yritän uudestaan."
              : "Lisää ensin ainekset, niin ehdotan jotain sopivaa."}
          </HiivaSpeech>
          {suggestions.length > 0 ? (
            <div className="chips">
              {suggestions.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className="chip chip--reason"
                  onClick={() => addSuggestion(s.name)}
                >
                  <span>
                    {s.name} <small>· sopii: {s.via.slice(0, 3).join(", ")}</small>
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </section>

        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : null}

        <div className="savebar">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate(original ? `/resepti/${original.id}` : "/reseptit")}
          >
            Peruuta
          </button>
          <button type="submit" className="btn btn-primary btn-xl" disabled={flow !== null}>
            {flow !== null ? "Tallennetaan..." : "Tallenna"}
          </button>
        </div>
      </form>

      {pendingName !== undefined ? (
        <NewIngredientDialog
          key={cleanName(pendingName)}
          name={pendingName}
          onDone={(canonical) => {
            // Rows keep the name the baker typed, so remember the canonical name for this one.
            setRenames((prev) => ({ ...prev, [cleanName(pendingName)]: canonical }));
          }}
          onCancel={() => setFlow(null)}
        />
      ) : null}

      {flow === "duplicates" ? (
        <DuplicateDialog matches={dups} onSaveAnyway={commit} onCancel={() => setFlow(null)} />
      ) : null}
    </>
  );
}
