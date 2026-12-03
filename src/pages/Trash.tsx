import { useState } from "react";
import ConfirmButton from "../components/ConfirmButton";
import HiivaSpeech from "../components/HiivaSpeech";
import { Link } from "../lib/router";
import { useStore } from "../lib/store";
import type { TrashItem } from "../types";

export default function Trash() {
  const { trash, restoreRecipe, purgeRecipe, emptyTrash } = useStore();
  const [restored, setRestored] = useState<{ id: string; title: string } | null>(null);

  function restore(item: TrashItem) {
    restoreRecipe(item.id);
    setRestored({ id: item.id, title: item.title });
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Poistetut</h1>
      </header>
      <p className="muted">Poistetut reseptit voi palauttaa. Lopullisesti poistettua ei saa takaisin.</p>

      {/* Always rendered, so screen readers announce the message when it appears. */}
      <div role="status" className={restored ? "banner" : undefined}>
        {restored ? (
          <>
            {restored.title} palautettiin. <Link to={`/resepti/${restored.id}`}>Avaa</Link>
          </>
        ) : null}
      </div>

      {trash.length > 0 ? (
        <div className="trash-list">
          {trash.map((item) => (
            <section key={item.id} className="card">
              <strong>{item.title}</strong>
              <span className="muted small">
                Poistettu {new Date(item.deletedAt).toLocaleDateString("fi-FI")}
              </span>
              <div className="button-row">
                <button type="button" className="btn btn-primary btn-small" onClick={() => restore(item)}>
                  Palauta
                </button>
                <ConfirmButton
                  label="Poista lopullisesti"
                  confirmLabel="Vahvista"
                  className="btn-danger-soft btn-small"
                  onConfirm={() => purgeRecipe(item.id)}
                />
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="card empty">
          <HiivaSpeech mood="idle" size={100}>
            Ei poistettuja reseptejä.
          </HiivaSpeech>
        </section>
      )}

      {trash.length > 0 ? (
        <section className="danger-zone">
          <ConfirmButton
            label="Tyhjennä poistetut"
            confirmLabel="Vahvista: tyhjennä"
            className="btn-danger-soft btn-block"
            onConfirm={emptyTrash}
          />
        </section>
      ) : null}
    </div>
  );
}
