import { useMemo, useState, type FormEvent } from "react";
import ConfirmButton from "../components/ConfirmButton";
import HiivaSpeech from "../components/HiivaSpeech";
import RecipeCard from "../components/RecipeCard";
import { Link, navigate } from "../lib/router";
import { useStore } from "../lib/store";
import type { Folder, Recipe } from "../types";

function countText(n: number): string {
  return n === 1 ? "1 resepti" : `${n} reseptiä`;
}

export default function FolderView({ id }: { id: string }) {
  const { folders } = useStore();
  const folder = folders.find((f) => f.id === id);

  if (!folder) {
    return (
      <div className="page">
        <section className="card empty">
          <HiivaSpeech mood="idle" size={110}>
            Tätä kansiota ei löytynyt.
          </HiivaSpeech>
          <Link to="/reseptit" className="btn btn-soft">
            Takaisin resepteihin
          </Link>
        </section>
      </div>
    );
  }

  return <FolderDetail key={folder.id} folder={folder} />;
}

function FolderDetail({ folder }: { folder: Folder }) {
  const { recipes, updateFolder, deleteFolder, toggleInFolder } = useStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [nameMissing, setNameMissing] = useState(false);

  const byId = useMemo(() => new Map(recipes.map((r) => [r.id, r] as const)), [recipes]);

  // Recipes that were deleted (sent to the trash) are left out, but stay in the folder for a restore.
  const items = folder.recipeIds.map((rid) => byId.get(rid)).filter((r): r is Recipe => r !== undefined);

  function startEdit() {
    setName(folder.name);
    setOwner(folder.owner);
    setNameMissing(false);
    setEditing(true);
  }

  function saveEdit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed === "") {
      setNameMissing(true);
      return;
    }
    updateFolder(folder.id, trimmed, owner);
    setEditing(false);
  }

  function removeFolder() {
    deleteFolder(folder.id);
    navigate("/reseptit");
  }

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>{folder.name}</h1>
          <p className="muted small">
            {folder.owner !== "" ? `Tehnyt: ${folder.owner}` : "Tekijä puuttuu"} · {countText(items.length)}
          </p>
        </div>
        <div className="page-head__actions">
          <button type="button" className="btn btn-small btn-soft" onClick={startEdit}>
            Muokkaa
          </button>
        </div>
      </header>

      {editing ? (
        <form className="card" onSubmit={saveEdit} noValidate>
          <div className="field">
            <label htmlFor="folder-name">Kansion nimi</label>
            <input
              id="folder-name"
              type="text"
              required
              autoFocus
              value={name}
              aria-invalid={nameMissing}
              aria-describedby={nameMissing ? "folder-name-error" : undefined}
              onChange={(e) => {
                setName(e.target.value);
                setNameMissing(false);
              }}
            />
            {nameMissing ? (
              <p id="folder-name-error" className="error small">
                Anna kansiolle nimi.
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="folder-owner">Tekijä</label>
            <input id="folder-owner" type="text" value={owner} onChange={(e) => setOwner(e.target.value)} />
          </div>
          <div className="button-row">
            <button type="submit" className="btn btn-primary">
              Tallenna
            </button>
            <button type="button" className="btn btn-soft" onClick={() => setEditing(false)}>
              Peruuta
            </button>
          </div>
        </form>
      ) : null}

      {items.length > 0 ? (
        <div className="recipe-grid">
          {items.map((recipe) => (
            <div key={recipe.id} className="folder-item">
              <RecipeCard recipe={recipe} />
              <button
                type="button"
                className="btn btn-soft btn-small btn-block"
                aria-label={`Poista kansiosta: ${recipe.title}`}
                onClick={() => toggleInFolder(folder.id, recipe.id)}
              >
                Poista kansiosta
              </button>
            </div>
          ))}
        </div>
      ) : (
        <section className="card empty">
          <HiivaSpeech mood="idle" size={100}>
            Kansio on tyhjä. Lisää reseptejä reseptin sivulta kohdasta Kansiot.
          </HiivaSpeech>
        </section>
      )}

      <section className="danger-zone">
        <ConfirmButton
          label="Poista kansio"
          confirmLabel="Vahvista: poista kansio"
          className="btn-danger-soft btn-block"
          onConfirm={removeFolder}
        />
        <p className="muted small">Reseptit eivät poistu.</p>
      </section>
    </div>
  );
}
