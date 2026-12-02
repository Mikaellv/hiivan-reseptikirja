# Hiivan reseptikirja: build plan

An offline version of Leipuri Hiiva. No server, no AI, no login. It runs in the browser on any device and keeps the baker's own data in `localStorage`. The interface is in Finnish. It uses the same Hiiva cat and the same warm bakery theme as `web/`.

## Ground rules

- Work only inside `offline/`. Never edit `web/`, `server/` or `shared/`, and never import from them.
- React 18 + TypeScript, built with Vite. No new npm packages. No `react-router`: use the hash router below, because the built app must work when opened as a file (`file://`).
- Don't touch files you don't own (table below). If you need something from another agent's file, import it by the path and props given here, even if the file doesn't exist yet.
- Finnish UI text, short and plain. Hiiva speaks in first person, a bit smug and lazy, never long.
- All styles use the tokens in `src/base.css` (`--bg`, `--surface`, `--primary`, `--radius` ...). `base.css` already has `.page`, `.page-head`, `.card`, `.btn`, `.btn-primary`, `.btn-soft`, `.btn-ghost`, `.btn-small`, `.btn-block`, `.field`, `.segmented`, `.chips`, `.chip`, `.chip.is-on`, `.badge`, `.search`, `.recipe-grid`, `.recipe-card`, `.cover--empty`, `.speech`, `.speech-bubble`, `.tabbar`, `.tab`, `.ingredients`, `.ingredient-row`, `.steps`, `.muted`, `.small`. Reuse them. Read `src/base.css` before writing new CSS.
- When done: `npx tsc --noEmit` in `offline/` must pass for your files.

## Already written (don't change without asking the planner)

| File | What it has |
|---|---|
| `src/types.ts` | `Recipe`, `Ingredient`, `CatalogItem`, `Family`, `UserData`, `Taste` |
| `src/lib/parse.ts` | `parseIngredients(text)`, `ingredientsToText(list)`, `UNITS` |
| `src/lib/bakers.ts` | `scaleIngredients(list, factor)`, `flourTotal`, `bakerPercent`, `servingsCount`, `scaledServings` |
| `src/lib/graph.ts` | `buildCatalog`, `cleanName`, `resolve(catalog, name)`, `ingredientSet`, `buildGraph`, `suggest(graph, catalog, selected, limit)`, `neighbours`, types `Catalog`, `Graph`, `Suggestion` |
| `src/lib/duplicates.ts` | `findDuplicates(candidate, recipes, catalog)`, `titleSimilarity` |
| `src/lib/format.ts` | `formatNumber`, `formatAmount`, `parseNumber` ... |
| `src/lib/constants.ts` | `categoriesFor(taste)`, `flavoursFor(taste)`, `tasteLabel`, `ALL_CATEGORIES`, `APP_VERSION` |
| `src/data/ingredients.ts` | `BUILTIN_CATALOG`, `BUILTIN_PAIRS`, `FAMILY_LABELS`, `FAMILY_COLORS` |
| `src/data/seed.ts` | `SeedRecipe`, `fromSeed` |
| `src/data/recipes.ts` | `BUILTIN_RECIPES` (from `sweet.ts` + `salty.ts`) |
| `src/components/Hiiva.tsx` | `<Hiiva mood size />`, moods `idle`, `thinking`, `talking`, `celebrating`. Copied from `web/`, don't edit |
| `scripts/check-data.ts` | `npm run check-data` checks the built-in data |
| `vite.config.ts`, `index.html`, `public/sw.js`, `public/manifest.webmanifest` | single-file build and offline cache |

## Ownership

| Agent | Files |
|---|---|
| Content S | `src/data/sweet.ts` |
| Content T | `src/data/salty.ts`, `src/data/jokes.ts` |
| App A | `src/main.tsx`, `src/App.tsx`, `src/app.css`, `src/lib/router.tsx`, `src/lib/store.tsx`, `src/components/{TabBar,RecipeCard,ConfirmButton,HiivaSpeech,IngredientList}.tsx`, `src/pages/{Home,Recipes,RecipeView,Settings}.tsx` |
| App B | `src/editor.css`, `src/components/{NewIngredientDialog,DuplicateDialog,IngredientInput}.tsx`, `src/pages/{RecipeEdit,Flavours}.tsx`, `src/lib/layout.ts` |

## Shared interfaces (both App agents code against these exactly)

### `src/lib/router.tsx` (A)

```ts
export function useRoute(): { path: string; parts: string[] }; // "#/resepti/abc" -> path "/resepti/abc", parts ["resepti","abc"]
export function navigate(path: string): void;                   // sets location.hash = "#" + path
export function Link(props: { to: string; className?: string; children: ReactNode }): JSX.Element; // <a href={"#"+to}>
```

Routes: `/` Home, `/reseptit` Recipes, `/resepti/:id` RecipeView, `/uusi` RecipeEdit (new), `/muokkaa/:id` RecipeEdit (edit), `/maut` Flavours, `/asetukset` Settings. Unknown paths go to Home. Scroll to top on route change.

### `src/lib/store.tsx` (A)

```ts
export interface StoreValue {
  recipes: Recipe[];        // built-ins minus hiddenBuiltins, with user copies replacing same-id built-ins, plus user recipes; sorted by title with Intl.Collator("fi")
  getRecipe(id: string): Recipe | undefined;
  catalog: Catalog;         // buildCatalog([...BUILTIN_CATALOG, ...user.ingredients])
  graph: Graph;             // buildGraph(catalog, recipes, [...BUILTIN_PAIRS, ...user.pairs])
  user: UserData;
  storageOk: boolean;       // false if localStorage could not be read or written
  saveRecipe(recipe: Recipe): void;      // insert or replace by id in user.recipes, sets updatedAt (and createdAt if new); builtin stays as given
  deleteRecipe(id: string): void;        // removes the user copy; if a built-in has this id, adds it to hiddenBuiltins
  addIngredient(item: CatalogItem, pairsWith: string[]): void; // appends item (if its name is new) and one pair [item.name, p] per entry
  exportJson(): string;                  // JSON.stringify(user, null, 2)
  importJson(text: string): string | null; // replaces user data; returns an error message in Finnish, or null on success. Accept only version 1 with array fields
  resetAll(): void;                      // empty user data
}
export function StoreProvider(props: { children: ReactNode }): JSX.Element;
export function useStore(): StoreValue;
export function newId(): string; // crypto.randomUUID when available, else time + random
```

`localStorage` key `hiivan-reseptikirja/v1`. Wrap reads and writes in try/catch. Memoise catalog and graph with `useMemo`. The built-in data is never written to storage.

### Components (A)

```ts
// TabBar.tsx: bottom bar with Koti "/", Reseptit "/reseptit", Maut "/maut", Asetukset "/asetukset". Same look as web/src/components/TabBar.tsx (read it), using Link and useRoute for the active tab.
// HiivaSpeech.tsx
export default function HiivaSpeech(props: { mood: HiivaMood; size?: number; children?: ReactNode }): JSX.Element; // same markup as web/src/components/HiivaSpeech.tsx
// ConfirmButton.tsx: two-tap confirm for deletes, like web/src/components/ConfirmButton.tsx (read it)
export default function ConfirmButton(props: { label: string; confirmLabel: string; onConfirm: () => void; className?: string }): JSX.Element;
// RecipeCard.tsx: tile with cover placeholder (bread icon, like web/src/components/CoverImage.tsx BreadIcon), title, "Makea · Pullat", badge "oma" when !builtin
export default function RecipeCard(props: { recipe: Recipe }): JSX.Element;
// IngredientList.tsx: grouped list like web/src/components/IngredientTable.tsx, read-only, optional baker's % column
export default function IngredientList(props: { ingredients: Ingredient[]; showPercent?: boolean }): JSX.Element;
```

### Components (B)

```ts
// IngredientInput.tsx: text input with a <datalist> of every catalogue name (not aliases), so typing autocompletes.
export default function IngredientInput(props: { value: string; onChange: (v: string) => void; placeholder?: string; id?: string; ariaLabel?: string }): JSX.Element;
// NewIngredientDialog.tsx: modal. See "New ingredient" below.
export default function NewIngredientDialog(props: { name?: string; onDone: (canonicalName: string) => void; onCancel: () => void }): JSX.Element;
// DuplicateDialog.tsx: modal listing Duplicate[] with reason; buttons "Avaa resepti" (navigate to it), "Tallenna silti", "Peruuta".
export default function DuplicateDialog(props: { matches: Duplicate[]; onSaveAnyway: () => void; onCancel: () => void }): JSX.Element;
```

Modals: fixed overlay, card in the middle, `role="dialog"`, `aria-modal`, Escape cancels, focus the first input on open.

## Pages

### Home (A)
- Hiiva (size ~150) in a speech bubble telling a random cat joke from `CAT_JOKES`. Button "Kerro toinen" picks another one, never the same twice in a row. Hiiva's mood is `talking` for 1.6 s after a new joke, then `idle`.
- Greeting by time of day (`greetingFor` style), then buttons: "Selaa reseptejä" (/reseptit), "Mitä leivotaan?" (/maut), "Lisää oma resepti" (/uusi).
- "Päivän resepti": one recipe picked by the date (same all day), as a RecipeCard. Then "Omat reseptit": the 4 most recently updated user recipes, if any.
- A line showing how many recipes the book has.

### Recipes (A)
- Search box (matches title, description, ingredient names, flavours; case-insensitive). Segmented Kaikki / Makea / Suolainen. Category chips (only categories that have recipes in the current taste filter). A "+ Uusi" button in the page head to /uusi.
- Grid of RecipeCards, result count, empty state with Hiiva `idle` and a short line.
- Keep the filters in `sessionStorage` so they survive opening a recipe and coming back.

### RecipeView (A): `/resepti/:id`
- Title, description, "Makea · Pullat · 24 kpl" (servings scaled), flavour chips.
- Scaling card "Määrät":
  - segmented ½×, 1×, 1½×, 2×, 3×;
  - "Kappaleita" number input when `servingsCount` gives a number: typing n sets factor n / base;
  - "Jauhoja yhteensä (g)" input when `flourTotal > 0`: typing g sets factor g / flour;
  - all three stay in sync and show the current factor; a "Palauta" button sets 1×.
  - toggle "Leipurin prosentit" shows the % column.
- IngredientList with `scaleIngredients(recipe.ingredients, factor)`. "maun mukaan" rows stay unscaled.
- Steps as an ordered list.
- "Sopii tähän myös": up to 5 `suggest()` results for the recipe's non-staple ingredients, as chips with "sopii: x, y".
- Buttons: Muokkaa (/muokkaa/:id), "Tee oma versio" (copies the recipe with a new id, title + " (oma versio)", builtin false, opens /muokkaa/newid after saving), ConfirmButton Poista (deleteRecipe, then go to /reseptit).
- Unknown id: friendly not-found card with Hiiva.

### Settings (A)
- Counts: built-in recipes, own recipes, own ingredients, own pairings.
- Warning card if `!storageOk`.
- "Vie varmuuskopio": downloads `hiivan-reseptikirja-YYYY-MM-DD.json` (Blob + temporary `<a download>`).
- "Tuo varmuuskopio": file input, `importJson`, show the error or "Tuotu".
- ConfirmButton "Poista kaikki omat tiedot" → resetAll.
- "Asenna puhelimeen" help: iPhone (Safari → Jaa → Lisää Koti-valikkoon), Android (Chrome → Asenna sovellus), computer (open `index.html` from the downloaded folder). Note that data stays in this browser only, so back up.
- Version.

### RecipeEdit (B): `/uusi` and `/muokkaa/:id`
- Fields: title, description, taste segmented, category select (`categoriesFor(taste)` plus the current value if it isn't in the list), flavours as toggle chips from `flavoursFor(taste)` plus a small input to add a custom one, servings text.
- Ingredient rows: name (IngredientInput), amount (text, Finnish comma allowed, empty = maun mukaan), unit select (`UNITS`, "" shown as "–"), flour checkbox ("jauho"), group text (optional, placeholder "Ryhmä"), remove button. "+ Lisää aines" adds a row. Under each name: `→ voi` in muted text when `resolve` finds it under another name, or a badge "uusi aines" when it finds nothing.
- Toggle "Muokkaa tekstinä": a textarea using `ingredientsToText` / `parseIngredients` with the format help (`500 g vehnäjauho*`, `- suola`, `Täyte:`).
- Steps: one textarea per step, add and remove buttons.
- Side card "Hiiva ehdottaa" (HiivaSpeech, mood `thinking` while there are no ingredients, `idle` otherwise): `suggest(graph, catalog, resolvedNonStapleNames, 8)` as chips "kaneli · sopii: omena, kardemumma". Tapping one adds a row with that name and no amount. Recomputes live.
- Save flow, in order:
  1. Validate: title and at least one named ingredient. Show the error inline.
  2. New ingredients: every row whose name doesn't `resolve`. Go through them one at a time with NewIngredientDialog (prefilled name). Cancel stops the save, keeping the form as is.
  3. Duplicates: `findDuplicates(draft, store.recipes, catalog)` (with the new catalogue). If any, show DuplicateDialog. "Tallenna silti" continues.
  4. `saveRecipe`, then navigate to `/resepti/:id`. Show Hiiva `celebrating` briefly on the recipe page if easy (e.g. `sessionStorage` flag), otherwise skip.
- Editing a built-in recipe saves a user copy with the same id (that's how the store overrides it).

### New ingredient (B): NewIngredientDialog
- Title "Uusi aines: <name>". Hiiva line: "En tunne tätä. Kerro kolme ainesta, joiden kanssa se sopii, niin opin."
- Name input (editable, required; prefilled when given).
- Family select from `FAMILY_LABELS`.
- Checkbox "Perusaine (ei makuehdotuksiin)" → `staple`.
- Three IngredientInputs "Sopii yhteen 1–3". Each must `resolve` to a known ingredient, all three different and not the new one. Show which canonical name each resolved to, or "Tuntematon" in red.
- Save calls `store.addIngredient({ name: cleanName(name), family, aliases: [], staple }, [three canonical names])`, then `onDone(name)`. If the name already resolves, say so and don't save.

### Flavours (B): `/maut`, title "Makukartta"
- Top card "Mitä leivotaan?": an IngredientInput + "Lisää", chips for the chosen ingredients (tap to remove). Below:
  - "Sopisi mukaan": `suggest()` results as chips with the reason, tap to add to the chosen list.
  - "Reseptit näillä": recipes whose `ingredientSet` contains all chosen; if none, the 5 with the most chosen ones ("Lähimmät"). As RecipeCards.
- Graph card: SVG of all non-staple ingredients that have at least one edge. Layout from `src/lib/layout.ts`:
  `export function layoutGraph(nodes: string[], edges: [string, string, number][], width: number, height: number): Map<string, { x: number; y: number }>`
  A plain force layout: deterministic start positions (hash of the name on a circle), about 300 iterations of repulsion, edge springs and a pull to the centre, positions clamped inside the box. Compute it once with `useMemo`.
  - Node radius by `sqrt(degree)`, fill from `FAMILY_COLORS`, edges as lines with opacity by weight.
  - Tapping a node toggles it in the chosen list. Chosen nodes get a thick outline; their neighbours stay full colour; everything else fades to 15 %.
  - Labels for chosen nodes, their neighbours and the 25 nodes with the highest degree.
  - viewBox 1000×1000, `width: 100%`. A family legend under it.
- Button "+ Uusi aines" opens NewIngredientDialog with an empty name. After saving, the new node shows up in the graph (the store recomputes it).
- Selected node info: for the last tapped node, show its family, its top neighbours (`neighbours()`), and how many recipes use it.

## Content

### Recipes (S: sweet, T: salty)
- Original recipe text written by you, never copied from a website or book. Classic Finnish home-baking recipes with realistic, tested-looking amounts. Metric: g for flour, sugar, butter; dl/ml for liquids is fine; `kpl` for eggs.
- Mark every flour with `*` so baker's percentages work. Use groups (`Taikina:`, `Täyte:`, `Kuorrute:`, `Voiteluun:`) where the recipe has parts.
- Ingredient names must be known to the catalogue: use the names and aliases in `src/data/ingredients.ts`. Don't edit `ingredients.ts`; if something is really missing, use the nearest known name and list it in your final report.
- Steps: 4 to 8 short imperative sentences with temperatures (°C) and times.
- `id`: lower-case ascii slug, unique. `flavours`: 1 to 3 from `src/lib/constants.ts` lists where possible. `servings`: start with a number ("24 kpl", "1 vuoka (24 cm)", "8 annosta").
- S: at least 28 sweet recipes across Pullat, Piirakat, Muffinit, Kakut, Keksit, Leivokset, Jälkiruoat (at least 3 per category).
- T: at least 20 salty recipes across Leivät, Sämpylät, Piirakat, Pizzat ja focacciat, Suolaiset leivonnaiset, Piiraat ja quichet (at least 3 per category).
- Run `npm run check-data` in `offline/`. It will still complain about counts the other agent owns; fix every "unknown ingredient" line that names one of your recipes.

### Cat jokes (T)
- At least 65 original short jokes in Finnish, one or two sentences each, about cats, preferably cats and baking, bread, butter, naps or the oven. Family-friendly. Mix one-liners, puns ("miau", "kissa", "tassu", "kehrätä", "hiiva") and little question-and-answer jokes. No well-known jokes copied verbatim.

## Verification (planner and Sonnet)
1. `npx tsc --noEmit` and `npm run check-data` pass.
2. `npm run build` gives one self-contained `dist/index.html` that opens from `file://`.
3. In the browser: scale a recipe, add a duplicate, add an unknown ingredient and its 3 pairings, see the graph change, reload and see everything kept, export and import.
