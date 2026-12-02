import { useEffect, useMemo, useState } from "react";
import HiivaSpeech from "../components/HiivaSpeech";
import RecipeCard from "../components/RecipeCard";
import { ALL_CATEGORIES, categoriesFor } from "../lib/constants";
import { Link } from "../lib/router";
import { useStore } from "../lib/store";
import type { Taste } from "../types";

const FILTER_KEY = "hiivan-reseptikirja/suodattimet";

interface Filters {
  query: string;
  taste: Taste | null;
  category: string | null;
}

const NO_FILTERS: Filters = { query: "", taste: null, category: null };

/** The filters survive opening a recipe and coming back. Sessions only, not stored for good. */
function readFilters(): Filters {
  try {
    const raw = window.sessionStorage.getItem(FILTER_KEY);
    if (!raw) return NO_FILTERS;
    const p = JSON.parse(raw) as Partial<Filters>;
    return {
      query: typeof p.query === "string" ? p.query : "",
      taste: p.taste === "sweet" || p.taste === "salty" ? p.taste : null,
      category: typeof p.category === "string" ? p.category : null,
    };
  } catch {
    return NO_FILTERS;
  }
}

function writeFilters(filters: Filters): void {
  try {
    window.sessionStorage.setItem(FILTER_KEY, JSON.stringify(filters));
  } catch {
    // Storage is blocked: the filters still work, they just do not survive a trip to a recipe.
  }
}

function countText(n: number): string {
  return n === 1 ? "1 resepti" : `${n} reseptiä`;
}

export default function Recipes() {
  const { recipes } = useStore();
  const [filters, setFilters] = useState<Filters>(readFilters);

  useEffect(() => {
    writeFilters(filters);
  }, [filters]);

  const byTaste = useMemo(
    () => (filters.taste ? recipes.filter((r) => r.taste === filters.taste) : recipes),
    [recipes, filters.taste],
  );

  // Only categories that have recipes in the current taste filter.
  const categories = useMemo(() => {
    const present = new Set(byTaste.map((r) => r.category));
    const base = filters.taste ? categoriesFor(filters.taste) : ALL_CATEGORIES;
    const ordered = base.filter((c) => present.has(c));
    const extra = [...present].filter((c) => c && !ordered.includes(c));
    return [...ordered, ...extra];
  }, [byTaste, filters.taste]);

  const visible = useMemo(() => {
    const q = filters.query.trim().toLocaleLowerCase("fi");
    return byTaste.filter((r) => {
      if (filters.category !== null && r.category !== filters.category) return false;
      if (!q) return true;
      const haystack = [
        r.title,
        r.description,
        r.flavours.join(" "),
        r.ingredients.map((i) => i.name).join(" "),
      ]
        .join(" ")
        .toLocaleLowerCase("fi");
      return haystack.includes(q);
    });
  }, [byTaste, filters.query, filters.category]);

  function chooseTaste(next: Taste | null) {
    setFilters((f) => ({ ...f, taste: next, category: null }));
  }

  function chooseCategory(c: string) {
    setFilters((f) => ({ ...f, category: f.category === c ? null : c }));
  }

  const tasteButtons: { value: Taste | null; label: string }[] = [
    { value: null, label: "Kaikki" },
    { value: "sweet", label: "Makea" },
    { value: "salty", label: "Suolainen" },
  ];

  return (
    <div className="page">
      <header className="page-head">
        <h1>Reseptit</h1>
        <div className="page-head__actions">
          <Link to="/uusi" className="btn btn-primary">
            + Uusi
          </Link>
        </div>
      </header>

      <input
        type="search"
        className="search"
        placeholder="Hae nimellä tai raaka-aineella"
        aria-label="Hae reseptejä"
        value={filters.query}
        onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
      />

      <div className="segmented segmented--wide" role="group" aria-label="Maku">
        {tasteButtons.map((t) => {
          const on = filters.taste === t.value;
          return (
            <button key={t.label} type="button" className={on ? "is-on" : ""} aria-pressed={on} onClick={() => chooseTaste(t.value)}>
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="filter-row filter-row--scroll" role="group" aria-label="Kategoria">
        {categories.map((c) => {
          const on = filters.category === c;
          return (
            <button key={c} type="button" className={`chip${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => chooseCategory(c)}>
              {c}
            </button>
          );
        })}
      </div>

      <p className="muted small">{countText(visible.length)}</p>

      {visible.length > 0 ? (
        <div className="recipe-grid">
          {visible.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="card empty">
          <HiivaSpeech mood="idle" size={100}>
            {recipes.length === 0 ? "Kirja on tyhjä. Lisää ensimmäinen resepti." : "Ei osumia. Kokeile toista hakua."}
          </HiivaSpeech>
        </div>
      )}
    </div>
  );
}
