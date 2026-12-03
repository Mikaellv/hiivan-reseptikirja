import { useEffect, useMemo, useState } from "react";
import HiivaSpeech from "../components/HiivaSpeech";
import ConfirmButton from "../components/ConfirmButton";
import IngredientList from "../components/IngredientList";
import { BreadIcon } from "../components/RecipeCard";
import { flourTotal, scaleIngredients, scaledServings, servingsCount } from "../lib/bakers";
import { tasteLabel } from "../lib/constants";
import { formatNumber, parseNumber } from "../lib/format";
import { ingredientSet, suggest } from "../lib/graph";
import { Link, navigate } from "../lib/router";
import { newId, useStore } from "../lib/store";
import type { Recipe } from "../types";

/** Set by the editor before it opens the recipe, so the recipe page can show a short celebration. */
const CELEBRATE_KEY = "hiivan-reseptikirja/juhla";

const PRESETS: { factor: number; label: string }[] = [
  { factor: 0.5, label: "½×" },
  { factor: 1, label: "1×" },
  { factor: 1.5, label: "1½×" },
  { factor: 2, label: "2×" },
  { factor: 3, label: "3×" },
];

export default function RecipeView({ id }: { id: string }) {
  const { getRecipe } = useStore();
  const recipe = getRecipe(id);

  if (!recipe) {
    return (
      <div className="page">
        <section className="card empty">
          <HiivaSpeech mood="idle" size={110}>
            Tätä reseptiä ei löytynyt. Ehkä se on poistettu.
          </HiivaSpeech>
          <Link to="/reseptit" className="btn btn-soft">
            Takaisin resepteihin
          </Link>
        </section>
      </div>
    );
  }

  return <RecipeDetail key={recipe.id} recipe={recipe} />;
}

const folderCollator = new Intl.Collator("fi");

function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const { catalog, graph, saveRecipe, deleteRecipe, folders, toggleInFolder } = useStore();
  const sortedFolders = useMemo(
    () => [...folders].sort((a, b) => folderCollator.compare(a.name, b.name)),
    [folders],
  );

  const base = servingsCount(recipe); // pieces in the recipe, e.g. 24 from "24 kpl"
  const flourBase = flourTotal(recipe.ingredients);

  const [factor, setFactor] = useState(1);
  // While the user types in an input, that input shows its own text. Other inputs show values from factor.
  const [piecesText, setPiecesText] = useState<string | null>(null);
  const [flourText, setFlourText] = useState<string | null>(null);
  const [showPercent, setShowPercent] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    let flag: string | null = null;
    try {
      flag = window.sessionStorage.getItem(CELEBRATE_KEY);
      if (flag === recipe.id) window.sessionStorage.removeItem(CELEBRATE_KEY);
    } catch {
      flag = null;
    }
    if (flag !== recipe.id) return;
    setCelebrate(true);
    const timer = window.setTimeout(() => setCelebrate(false), 2500);
    return () => window.clearTimeout(timer);
  }, [recipe.id]);

  const scaled = useMemo(() => scaleIngredients(recipe.ingredients, factor), [recipe.ingredients, factor]);

  const suggestions = useMemo(() => {
    const selected = [...ingredientSet(catalog, recipe)].filter(
      (n) => catalog.items.has(n) && !catalog.items.get(n)?.staple,
    );
    return suggest(graph, catalog, selected, 5);
  }, [graph, catalog, recipe]);

  function choosePreset(next: number) {
    setFactor(next);
    setPiecesText(null);
    setFlourText(null);
  }

  function typePieces(text: string) {
    setPiecesText(text);
    const n = parseNumber(text);
    if (n !== null && n > 0 && base) setFactor(n / base);
  }

  function typeFlour(text: string) {
    setFlourText(text);
    const grams = parseNumber(text);
    if (grams !== null && grams > 0 && flourBase > 0) setFactor(grams / flourBase);
  }

  function makeOwnVersion() {
    const copyId = newId();
    saveRecipe({
      ...recipe,
      id: copyId,
      title: `${recipe.title} (oma versio)`,
      builtin: false,
    });
    navigate(`/muokkaa/${copyId}`);
  }

  function removeRecipe() {
    deleteRecipe(recipe.id);
    navigate("/reseptit");
  }

  const meta = [tasteLabel(recipe.taste), recipe.category, recipe.servings ? scaledServings(recipe.servings, factor) : ""]
    .filter(Boolean)
    .join(" · ");
  const tags = [tasteLabel(recipe.taste), recipe.category, ...recipe.flavours].filter(Boolean);

  return (
    <article className="page">
      <div className="cover cover--empty hero" aria-hidden="true">
        <BreadIcon />
      </div>

      {celebrate ? (
        <section className="card">
          <HiivaSpeech mood="celebrating" size={100}>
            Tallennettu! Hyvää leivontaa.
          </HiivaSpeech>
        </section>
      ) : null}

      <header className="recipe-head">
        <h1>{recipe.title}</h1>
        {recipe.description ? <p className="recipe-head__description">{recipe.description}</p> : null}
        <div className="chips">
          {tags.map((tag, i) => (
            <span key={`${i}-${tag}`} className="chip chip--static">
              {tag}
            </span>
          ))}
        </div>
        <p className="muted small">{meta}</p>
      </header>

      <section className="card">
        <div className="card-head">
          <h2>Määrät</h2>
          {factor !== 1 ? (
            <button type="button" className="btn btn-small btn-soft" onClick={() => choosePreset(1)}>
              Palauta
            </button>
          ) : null}
        </div>

        <div className="segmented segmented--wide scale-steps" role="group" aria-label="Annoskoko">
          {PRESETS.map((p) => {
            const on = Math.abs(factor - p.factor) < 0.001;
            return (
              <button key={p.factor} type="button" className={on ? "is-on" : ""} aria-pressed={on} onClick={() => choosePreset(p.factor)}>
                {p.label}
              </button>
            );
          })}
        </div>

        {base !== null || flourBase > 0 ? (
          <div className="field-row">
            {base !== null ? (
              <div className="field">
                <label htmlFor="pieces">Kappaleita</label>
                <input
                  id="pieces"
                  type="text"
                  inputMode="decimal"
                  value={piecesText ?? formatNumber(base * factor, 1)}
                  onChange={(e) => typePieces(e.target.value)}
                  onBlur={() => setPiecesText(null)}
                />
              </div>
            ) : null}
            {flourBase > 0 ? (
              <div className="field">
                <label htmlFor="flour">Jauhoja yhteensä (g)</label>
                <input
                  id="flour"
                  type="text"
                  inputMode="decimal"
                  value={flourText ?? formatNumber(flourBase * factor, 0)}
                  onChange={(e) => typeFlour(e.target.value)}
                  onBlur={() => setFlourText(null)}
                />
              </div>
            ) : null}
          </div>
        ) : null}

        <p className="muted small">Kerroin ×{formatNumber(factor, 2)}</p>

        <label className="check">
          <input type="checkbox" checked={showPercent} onChange={(e) => setShowPercent(e.target.checked)} />
          Leipurin prosentit
        </label>

        <IngredientList ingredients={scaled} showPercent={showPercent} />
      </section>

      <section className="card">
        <h2>Valmistus</h2>
        <ol className="steps">
          {recipe.steps.map((step, i) => (
            <li key={i}>
              <span className="steps__num">{i + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {suggestions.length > 0 ? (
        <section className="card">
          <h2>Sopii tähän myös</h2>
          <div className="chips">
            {suggestions.map((s) => (
              <span key={s.name} className="chip chip--static">
                {s.name} <span className="muted small">sopii: {s.via.slice(0, 2).join(", ")}</span>
              </span>
            ))}
          </div>
        </section>
      ) : null}

      <section className="card">
        <h2>Kansiot</h2>
        {sortedFolders.length > 0 ? (
          <div className="chips">
            {sortedFolders.map((folder) => {
              const on = folder.recipeIds.includes(recipe.id);
              return (
                <button
                  key={folder.id}
                  type="button"
                  className={`chip${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggleInFolder(folder.id, recipe.id)}
                >
                  {folder.name}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="muted small">
            Ei kansioita. <Link to="/reseptit">Tee kansio</Link>
          </p>
        )}
      </section>

      <div className="button-row">
        <Link to={`/muokkaa/${recipe.id}`} className="btn btn-primary">
          Muokkaa
        </Link>
        <button type="button" className="btn btn-soft" onClick={makeOwnVersion}>
          Tee oma versio
        </button>
      </div>

      <section className="danger-zone">
        <ConfirmButton
          label="Poista resepti"
          confirmLabel="Vahvista: siirrä poistettuihin"
          className="btn-danger-soft btn-block"
          onConfirm={removeRecipe}
        />
      </section>
    </article>
  );
}
