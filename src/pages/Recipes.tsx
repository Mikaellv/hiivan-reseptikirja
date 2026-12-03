import { useEffect, useMemo, useState, type FormEvent } from "react";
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

const folderCollator = new Intl.Collator("fi");

export default function Recipes() {
  const { recipes, folders, trash, user, createFolder } = useStore();
  const [filters, setFilters] = useState<Filters>(readFilters);
  const [folderFormOpen, setFolderFormOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [folderOwner, setFolderOwner] = useState("");
  const [folderNameMissing, setFolderNameMissing] = useState(false);

  useEffect(() => {
    writeFilters(filters);
  }, [filters]);

  // Folders only count recipes that are still in the book (not trashed).
  const liveIds = useMemo(() => new Set(recipes.map((r) => r.id)), [recipes]);
  const sortedFolders = useMemo(
    () => [...folders].sort((a, b) => folderCollator.compare(a.name, b.name)),
    [folders],
  );

  function openFolderForm() {
    setFolderName("");
    setFolderOwner(user.lastOwner);
    setFolderNameMissing(false);
    setFolderFormOpen(true);
  }

  function submitFolder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = folderName.trim();
    if (name === "") {
      setFolderNameMissing(true);
      return;
    }
    createFolder(name, folderOwner);
    setFolderFormOpen(false);
  }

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

      <section className="folders">
        <div className="card-head">
          <h2>Kansiot</h2>
          <button type="button" className="btn btn-small btn-soft" onClick={openFolderForm}>
            + Uusi kansio
          </button>
        </div>

        {folderFormOpen ? (
          <form className="card" onSubmit={submitFolder} noValidate>
            <div className="field">
              <label htmlFor="folder-name">Kansion nimi</label>
              <input
                id="folder-name"
                type="text"
                required
                autoFocus
                value={folderName}
                aria-invalid={folderNameMissing}
                aria-describedby={folderNameMissing ? "folder-name-error" : undefined}
                onChange={(e) => {
                  setFolderName(e.target.value);
                  setFolderNameMissing(false);
                }}
              />
              {folderNameMissing ? (
                <p id="folder-name-error" className="error small">
                  Anna kansiolle nimi.
                </p>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="folder-owner">Tekijä</label>
              <input id="folder-owner" type="text" value={folderOwner} onChange={(e) => setFolderOwner(e.target.value)} />
            </div>
            <div className="button-row">
              <button type="submit" className="btn btn-primary">
                Luo kansio
              </button>
              <button type="button" className="btn btn-soft" onClick={() => setFolderFormOpen(false)}>
                Peruuta
              </button>
            </div>
          </form>
        ) : null}

        {sortedFolders.length > 0 ? (
          <div className="folder-list">
            {sortedFolders.map((folder) => (
              <Link key={folder.id} to={`/kansio/${folder.id}`} className="card folder-card">
                <strong>{folder.name}</strong>
                <span className="muted small">
                  {folder.owner !== "" ? `Tehnyt: ${folder.owner}` : "Tekijä puuttuu"}
                </span>
                <span className="muted small">{countText(folder.recipeIds.filter((id) => liveIds.has(id)).length)}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="muted">Ei kansioita vielä. Tee kansio ja kokoa siihen omat suosikkisi.</p>
        )}
      </section>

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

      {trash.length > 0 ? (
        <div className="button-row">
          <Link to="/poistetut" className="btn btn-soft">
            Poistetut ({trash.length})
          </Link>
        </div>
      ) : null}
    </div>
  );
}
