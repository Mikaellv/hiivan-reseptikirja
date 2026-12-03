import { useState, type ChangeEvent } from "react";
import ConfirmButton from "../components/ConfirmButton";
import { BUILTIN_RECIPES } from "../data/recipes";
import { APP_VERSION } from "../lib/constants";
import { Link } from "../lib/router";
import { useStore } from "../lib/store";

function localDate(date: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

export default function Settings() {
  const { user, storageProblem, exportJson, importJson, resetAll, folders, trash } = useStore();
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetMsg, setResetMsg] = useState(false);

  // Built-in recipes that are visible and not edited. Hidden ones are left out, and an edited
  // built-in is counted under "muokattuja" instead.
  const builtinIds = new Set(BUILTIN_RECIPES.map((r) => r.id));
  const hidden = new Set(user.hiddenBuiltins);
  const edited = user.recipes.filter((r) => builtinIds.has(r.id));
  const editedIds = new Set(edited.map((r) => r.id));
  const builtinVisible = BUILTIN_RECIPES.filter((r) => !hidden.has(r.id) && !editedIds.has(r.id)).length;
  const ownRecipes = user.recipes.filter((r) => r.builtin === false && !builtinIds.has(r.id)).length;

  function backup() {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hiivan-reseptikirja-${localDate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const error = importJson(await file.text());
      setResetMsg(false);
      setImportMsg(error ? { ok: false, text: error } : { ok: true, text: "Tuotu." });
    } catch {
      setImportMsg({ ok: false, text: "Tiedoston lukeminen ei onnistunut." });
    }
    // Clear the picker, so choosing the same file again still fires onChange.
    input.value = "";
  }

  function removeAll() {
    resetAll();
    setImportMsg(null);
    setResetMsg(true);
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Asetukset</h1>
      </header>

      {storageProblem === "corrupt" ? (
        <div className="error-box" role="alert">
          <p>
            Tallennettuja tietoja ei voitu lukea. Ne on jätetty ennalleen. Voit tuoda varmuuskopion tai aloittaa
            alusta.
          </p>
        </div>
      ) : null}
      {storageProblem === "unavailable" ? (
        <div className="error-box" role="alert">
          <p>Tietojen tallennus ei toimi tässä selaimessa. Tee varmuuskopio ennen kuin suljet sivun.</p>
        </div>
      ) : null}

      <section className="card">
        <h2>Varmuuskopio</h2>
        <p className="muted">
          Tiedot säilyvät vain tässä selaimessa. Lataa varmuuskopio silloin tällöin ja tallenna se muualle.
        </p>
        <button type="button" className="btn btn-soft btn-block" onClick={backup}>
          Vie varmuuskopio
        </button>
        <label className="field">
          <span>Tuo varmuuskopio (korvaa omat tietosi)</span>
          <input type="file" accept=".json,application/json" onChange={(e) => void onFile(e)} />
        </label>
        {importMsg ? (
          <p className={importMsg.ok ? "banner" : "error"} role={importMsg.ok ? "status" : "alert"}>
            {importMsg.text}
          </p>
        ) : null}
      </section>

      <section className="card">
        <h2>Asenna puhelimeen</h2>
        <ul className="help-list">
          <li>
            <strong>iPhone:</strong> avaa sivu Safarilla, paina Jaa ja valitse Lisää Koti-valikkoon.
          </li>
          <li>
            <strong>Android:</strong> avaa sivu Chromella ja valitse Asenna sovellus.
          </li>
          <li>
            <strong>Tietokone:</strong> avaa Hiivan-reseptikirja.html selaimella.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2>Tietoa</h2>
        <dl className="info-list">
          <div>
            <dt>Sisäänrakennetut reseptit</dt>
            <dd>{builtinVisible}</dd>
          </div>
          {edited.length > 0 ? (
            <div>
              <dt>Muokattuja</dt>
              <dd>{edited.length}</dd>
            </div>
          ) : null}
          <div>
            <dt>Omat reseptit</dt>
            <dd>{ownRecipes}</dd>
          </div>
          <div>
            <dt>Omat ainekset</dt>
            <dd>{user.ingredients.length}</dd>
          </div>
          <div>
            <dt>Omat yhdistelmät</dt>
            <dd>{user.pairs.length}</dd>
          </div>
          <div>
            <dt>Kansiot</dt>
            <dd>{folders.length}</dd>
          </div>
          <div>
            <dt>Poistetut</dt>
            <dd>{trash.length > 0 ? <Link to="/poistetut">{trash.length}</Link> : trash.length}</dd>
          </div>
          <div>
            <dt>Versio</dt>
            <dd>{APP_VERSION}</dd>
          </div>
        </dl>
      </section>

      <section className="danger-zone">
        <ConfirmButton
          label="Poista kaikki omat tiedot"
          confirmLabel="Vahvista: poista kaikki"
          className="btn-danger-soft btn-block"
          onConfirm={removeAll}
        />
        <p className="muted small">
          Poistaa omat reseptit, kansiot, ainekset, yhdistelmät ja poistettujen listan. Poistetut valmiit reseptit eivät
          palaa.
        </p>
        {resetMsg ? <p className="muted small">Omat tiedot on poistettu.</p> : null}
      </section>
    </div>
  );
}
