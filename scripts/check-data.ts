// Checks the built-in data: every recipe ingredient resolves to the catalogue, ids are unique,
// pairings use known names, and there are enough recipes and jokes. Run: npm run check-data
import { BUILTIN_CATALOG, BUILTIN_PAIRS } from "../src/data/ingredients";
import { BUILTIN_RECIPES } from "../src/data/recipes";
import { CAT_JOKES } from "../src/data/jokes";
import { buildCatalog, resolve } from "../src/lib/graph";
import { findDuplicates } from "../src/lib/duplicates";

const catalog = buildCatalog(BUILTIN_CATALOG);
let problems = 0;
const fail = (msg: string) => {
  problems++;
  console.log("  " + msg);
};

console.log(`Recipes: ${BUILTIN_RECIPES.length}, jokes: ${CAT_JOKES.length}, ingredients: ${BUILTIN_CATALOG.length}, pairs: ${BUILTIN_PAIRS.length}`);
const ids = new Set<string>();
for (const r of BUILTIN_RECIPES) {
  if (ids.has(r.id)) fail(`duplicate id ${r.id}`);
  ids.add(r.id);
  if (r.ingredients.length < 3) fail(`${r.id}: fewer than 3 ingredients`);
  if (r.steps.length < 2) fail(`${r.id}: fewer than 2 steps`);
  for (const ing of r.ingredients) if (!resolve(catalog, ing.name)) fail(`${r.id}: unknown ingredient "${ing.name}"`);
  const dups = findDuplicates(r, BUILTIN_RECIPES, catalog);
  if (dups.length) console.log(`  note: ${r.id} looks like ${dups.map((d) => `${d.recipe.id} (${d.reason})`).join(", ")}`);
}
for (const [a, b] of BUILTIN_PAIRS) for (const n of [a, b]) if (!resolve(catalog, n)) fail(`pair uses unknown "${n}"`);
const seen = new Map<string, string>();
for (const item of BUILTIN_CATALOG)
  for (const form of [item.name, ...item.aliases]) {
    const prev = seen.get(form);
    if (prev && prev !== item.name) fail(`"${form}" is listed under both ${prev} and ${item.name}`);
    seen.set(form, item.name);
  }
if (BUILTIN_RECIPES.length < 45) fail(`only ${BUILTIN_RECIPES.length} recipes, want 45+`);
if (CAT_JOKES.length < 60) fail(`only ${CAT_JOKES.length} jokes, want 60+`);
if (new Set(CAT_JOKES).size !== CAT_JOKES.length) fail("repeated joke");
console.log(problems ? `${problems} problem(s)` : "OK");
process.exit(problems ? 1 : 0);
