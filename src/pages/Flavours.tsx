import { useMemo, useState, type KeyboardEvent } from "react";
import IngredientInput from "../components/IngredientInput";
import NewIngredientDialog from "../components/NewIngredientDialog";
import RecipeCard from "../components/RecipeCard";
import HiivaSpeech from "../components/HiivaSpeech";
import { layoutGraph } from "../lib/layout";
import { cleanName, ingredientSet, neighbours, resolve, suggest } from "../lib/graph";
import { useStore } from "../lib/store";
import { FAMILY_COLORS, FAMILY_LABELS } from "../data/ingredients";
import type { Family, Recipe } from "../types";
import "../editor.css";

const SIZE = 1000;
const TOP_LABELS = 15;
// Invisible tap area around each node, in viewBox units. Nodes are small on a phone.
const HIT_RADIUS = 26;
const collator = new Intl.Collator("fi");

interface NewDialog {
  name: string;
  // When the baker typed a name that is not known yet, the new ingredient goes straight into the mix.
  choose: boolean;
}

export default function Flavours() {
  const { recipes, catalog, graph } = useStore();
  const [chosen, setChosen] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [addError, setAddError] = useState<string | null>(null);
  const [unknownName, setUnknownName] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [dialog, setDialog] = useState<NewDialog | null>(null);

  // Nodes: every non-staple ingredient with at least one edge. Edges between those nodes only.
  const { nodes, edges, nodeSet } = useMemo(() => {
    const set = new Set<string>();
    for (const [name] of graph.edges) {
      if (catalog.items.has(name) && !catalog.items.get(name)?.staple && (graph.degree.get(name) ?? 0) > 0) {
        set.add(name);
      }
    }
    const list = [...set].sort(collator.compare);
    const links: [string, string, number][] = [];
    for (const a of list) {
      for (const [b, w] of graph.edges.get(a) ?? []) {
        if (a < b && set.has(b)) links.push([a, b, w]);
      }
    }
    return { nodes: list, edges: links, nodeSet: set };
  }, [graph, catalog]);

  const positions = useMemo(() => layoutGraph(nodes, edges, SIZE, SIZE), [nodes, edges]);

  const topLabels = useMemo(
    () =>
      new Set(
        [...nodes]
          .sort((a, b) => (graph.degree.get(b) ?? 0) - (graph.degree.get(a) ?? 0))
          .slice(0, TOP_LABELS),
      ),
    [nodes, graph],
  );

  const chosenSet = new Set(chosen);
  const neighbourSet = new Set<string>();
  for (const c of chosen) {
    for (const [n] of graph.edges.get(c) ?? []) if (nodeSet.has(n)) neighbourSet.add(n);
  }
  const focusing = chosen.length > 0;
  const dimmed = (name: string) => focusing && !chosenSet.has(name) && !neighbourSet.has(name);

  const suggestions = useMemo(
    () => (chosen.length > 0 ? suggest(graph, catalog, chosen, 8) : []),
    [graph, catalog, chosen],
  );

  const recipeSets = useMemo(
    () => recipes.map((recipe) => ({ recipe, set: ingredientSet(catalog, recipe) })),
    [recipes, catalog],
  );

  const { matches, closest } = useMemo(() => {
    if (chosen.length === 0) return { matches: [] as Recipe[], closest: [] as Recipe[] };
    const full = recipeSets.filter(({ set }) => chosen.every((c) => set.has(c))).map((x) => x.recipe);
    if (full.length > 0) return { matches: full, closest: [] as Recipe[] };
    const scored = recipeSets
      .map(({ recipe, set }) => ({ recipe, count: chosen.filter((c) => set.has(c)).length }))
      .filter((x) => x.count > 0)
      .sort((a, b) => b.count - a.count || collator.compare(a.recipe.title, b.recipe.title))
      .slice(0, 5)
      .map((x) => x.recipe);
    return { matches: [] as Recipe[], closest: scored };
  }, [chosen, recipeSets]);

  const legend = useMemo(() => {
    const families = new Set<Family>();
    for (const n of nodes) {
      const fam = catalog.items.get(n)?.family;
      if (fam) families.add(fam);
    }
    return (Object.keys(FAMILY_LABELS) as Family[]).filter((f) => families.has(f));
  }, [nodes, catalog]);

  function toggle(name: string) {
    setChosen((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }

  function tapAdd(name: string) {
    setChosen((prev) => (prev.includes(name) ? prev : [...prev, name]));
    setFocus(name);
  }

  function tapNode(name: string) {
    setFocus(name);
    toggle(name);
  }

  function addFromInput() {
    const typed = draft.trim();
    if (!typed) return;
    const hit = resolve(catalog, typed);
    if (!hit) {
      setAddError(`En tunne ainesta "${cleanName(typed)}" vielä.`);
      setUnknownName(typed);
      return;
    }
    setAddError(null);
    setUnknownName(null);
    setDraft("");
    setChosen((prev) => (prev.includes(hit) ? prev : [...prev, hit]));
    setFocus(hit);
  }

  const info = focus ? catalog.items.get(focus) : undefined;
  const focusNeighbours = focus ? neighbours(graph, catalog, focus, 8) : [];

  return (
    <div className="page">
      <header className="page-head">
        <h1>Makukartta</h1>
      </header>

      <section className="card">
        <h2>Mitä leivotaan?</h2>
        <p className="small muted">Lisää aineksia, niin näen, mikä niihin sopii.</p>
        <form
          className="inline-form"
          onSubmit={(e) => {
            e.preventDefault();
            addFromInput();
          }}
        >
          <IngredientInput
            id="flav-input"
            value={draft}
            placeholder="Esim. kaneli"
            ariaLabel="Lisää aines"
            onChange={(v) => {
              setDraft(v);
              setAddError(null);
              setUnknownName(null);
            }}
          />
          <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>
            Lisää
          </button>
        </form>
        {addError ? (
          <p className="error" role="alert">
            {addError}
          </p>
        ) : null}
        {unknownName ? (
          <button
            type="button"
            className="btn btn-soft btn-small"
            onClick={() => setDialog({ name: unknownName, choose: true })}
          >
            + Lisää uutena
          </button>
        ) : null}

        {chosen.length > 0 ? (
          <div className="chips">
            {chosen.map((name) => (
              <button
                key={name}
                type="button"
                className="chip is-on"
                aria-label={`Poista ${name}`}
                onClick={() => toggle(name)}
              >
                {name} ×
              </button>
            ))}
          </div>
        ) : (
          <p className="small muted">Ei vielä aineksia.</p>
        )}
      </section>

      {chosen.length > 0 ? (
        <section className="card">
          <h2>Sopisi mukaan</h2>
          {suggestions.length > 0 ? (
            <div className="chips">
              {suggestions.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className="chip chip--reason"
                  onClick={() => tapAdd(s.name)}
                >
                  <span>
                    {s.name} <small>· sopii: {s.via.slice(0, 3).join(", ")}</small>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <HiivaSpeech mood="thinking">Tähän en keksi vielä mitään. Kokeile jotain muuta.</HiivaSpeech>
          )}
        </section>
      ) : null}

      {chosen.length > 0 ? (
        <section className="card">
          <h2>Reseptit näillä</h2>
          {matches.length > 0 ? (
            <div className="recipe-grid">
              {matches.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : closest.length > 0 ? (
            <>
              <p className="small muted">Ei täysosumia. Lähimmät:</p>
              <div className="recipe-grid">
                {closest.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </>
          ) : (
            <p className="small muted">Ei reseptejä näillä aineksilla.</p>
          )}
        </section>
      ) : null}

      <section className="card flav-graph-card">
        <div className="card-head">
          <h2>Kartta</h2>
          <button type="button" className="btn btn-soft btn-small" onClick={() => setDialog({ name: "", choose: false })}>
            + Uusi aines
          </button>
        </div>
        <p className="small muted">Napauta ainesta, niin se valitaan. Yhteen sopivat näkyvät lähellä toisiaan.</p>

        {nodes.length > 0 ? (
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="flav-graph" role="img" aria-label="Makukartta">
            <g>
              {edges.map(([a, b, w]) => {
                const pa = positions.get(a);
                const pb = positions.get(b);
                if (!pa || !pb) return null;
                const touches = chosenSet.has(a) || chosenSet.has(b);
                // Normal edges never go below 0.25. Edges touching a chosen node are the strongest.
                const base = Math.min(0.6, 0.25 + 0.06 * Math.sqrt(w));
                const opacity = touches ? 0.9 : base;
                return (
                  <line
                    key={`${a}|${b}`}
                    className="flav-edge"
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    strokeWidth={touches ? 5 : 3}
                    strokeOpacity={opacity}
                  />
                );
              })}
            </g>
            <g>
              {nodes.map((name) => {
                const pos = positions.get(name);
                const item = catalog.items.get(name);
                if (!pos || !item) return null;
                const deg = graph.degree.get(name) ?? 1;
                const r = Math.min(38, 8 + 2.2 * Math.sqrt(deg));
                const on = chosenSet.has(name);
                return (
                  <g
                    key={name}
                    className={`flav-node${on ? " is-chosen" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={on}
                    aria-label={name}
                    opacity={dimmed(name) ? 0.15 : 1}
                    onClick={() => tapNode(name)}
                    onKeyDown={(e: KeyboardEvent<SVGGElement>) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        tapNode(name);
                      }
                    }}
                  >
                    <circle className="flav-hit" cx={pos.x} cy={pos.y} r={HIT_RADIUS} fill="transparent" />
                    <circle cx={pos.x} cy={pos.y} r={r} fill={FAMILY_COLORS[item.family]} />
                  </g>
                );
              })}
            </g>
            <g>
              {nodes.map((name) => {
                const pos = positions.get(name);
                if (!pos) return null;
                const show = chosenSet.has(name) || neighbourSet.has(name) || topLabels.has(name);
                if (!show) return null;
                const deg = graph.degree.get(name) ?? 1;
                const r = Math.min(38, 8 + 2.2 * Math.sqrt(deg));
                return (
                  <text
                    key={`label-${name}`}
                    className="flav-label"
                    x={pos.x}
                    y={pos.y + r + 30}
                    opacity={dimmed(name) ? 0.15 : 1}
                  >
                    {name}
                  </text>
                );
              })}
            </g>
          </svg>
        ) : (
          <p className="small muted">Kartassa ei vielä ole yhteyksiä.</p>
        )}

        {legend.length > 0 ? (
          <ul className="flav-legend">
            {legend.map((f) => (
              <li key={f}>
                <i style={{ background: FAMILY_COLORS[f] }} aria-hidden="true" />
                {FAMILY_LABELS[f]}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {focus && info ? (
        <section className="card flav-info">
          <h2>{info.name}</h2>
          <p className="small muted">
            {FAMILY_LABELS[info.family]} · {graph.recipesBy.get(focus)?.length ?? 0} reseptissä
          </p>
          {focusNeighbours.length > 0 ? (
            <p className="small">Sopii usein yhteen: {focusNeighbours.map(([n]) => n).join(", ")}</p>
          ) : (
            <p className="small muted">Ei vielä yhteyksiä.</p>
          )}
        </section>
      ) : null}

      {dialog ? (
        <NewIngredientDialog
          name={dialog.name}
          onDone={(canonical) => {
            setDialog(null);
            if (dialog.choose) {
              setChosen((prev) => (prev.includes(canonical) ? prev : [...prev, canonical]));
              setDraft("");
              setAddError(null);
              setUnknownName(null);
            }
          }}
          onCancel={() => setDialog(null)}
        />
      ) : null}
    </div>
  );
}
