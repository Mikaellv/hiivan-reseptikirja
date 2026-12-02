// Finds saved recipes that look like the one being saved: a near-identical name, or nearly the
// same ingredients. The baker decides; nothing is blocked.
import type { Recipe } from "../types";
import { ingredientSet, type Catalog } from "./graph";

export interface Duplicate {
  recipe: Recipe;
  reason: string;
  score: number;
}

function normTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-zåäöé0-9]/g, "")
    .trim();
}

function bigrams(text: string): Map<string, number> {
  const out = new Map<string, number>();
  for (let i = 0; i < text.length - 1; i++) {
    const g = text.slice(i, i + 2);
    out.set(g, (out.get(g) ?? 0) + 1);
  }
  return out;
}

// Kind-of-bake words at the end of a title. "Sipulipiirakka" and "Kanapiirakka" share most of
// their letters only because both are piirakka, so these are cut off before comparing.
const KIND = /(piirakka|piirakat|piiras|piirakkaa|kakku|kakut|leipä|leivät|sämpylä|sämpylät|pulla|pullat|muffini|muffinit|muffinssit|keksi|keksit|leivos|leivokset|torttu|tortut|rieska|focaccia|pizza|patonki|sarvet|puuro|paistos)$/;

/** Singular and plural forms of one kind of bake count as the same kind. */
function kindOf(word: string): string {
  return word.replace(/(kaa|at|et|ut|ät|t|s)$/, "").slice(0, 5);
}

/** Sørensen–Dice similarity of two titles, 0 to 1. */
export function titleSimilarity(a: string, b: string): number {
  let x = normTitle(a);
  let y = normTitle(b);
  const kx = x.match(KIND)?.[0];
  const ky = y.match(KIND)?.[0];
  if (kx && ky && kindOf(kx) === kindOf(ky) && x.length > kx.length && y.length > ky.length) {
    x = x.slice(0, -kx.length);
    y = y.slice(0, -ky.length);
  }
  if (!x || !y) return 0;
  if (x === y) return 1;
  const gx = bigrams(x);
  const gy = bigrams(y);
  let shared = 0;
  for (const [g, n] of gx) shared += Math.min(n, gy.get(g) ?? 0);
  const total = Math.max(x.length - 1, 1) + Math.max(y.length - 1, 1);
  return (2 * shared) / total;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const x of a) if (b.has(x)) shared++;
  return shared / (a.size + b.size - shared);
}

export function findDuplicates(
  candidate: Pick<Recipe, "id" | "title" | "ingredients">,
  recipes: Recipe[],
  catalog: Catalog,
): Duplicate[] {
  // Nearly every bake has flour, sugar, butter and eggs, so the whole ingredient list alone says
  // little. A match needs both a close whole list and close flavour ingredients (staples left out).
  const flavours = (set: Set<string>) => new Set([...set].filter((n) => !catalog.items.get(n)?.staple));
  const mine = ingredientSet(catalog, candidate);
  const myFlavours = flavours(mine);
  const out: Duplicate[] = [];
  for (const recipe of recipes) {
    if (recipe.id === candidate.id) continue;
    const t = titleSimilarity(candidate.title, recipe.title);
    const theirs = ingredientSet(catalog, recipe);
    const theirFlavours = flavours(theirs);
    const whole = mine.size >= 3 && theirs.size >= 3 ? jaccard(mine, theirs) : 0;
    const flavour =
      myFlavours.size === 0 && theirFlavours.size === 0 ? whole : jaccard(myFlavours, theirFlavours);
    const j = Math.min(whole, flavour);
    if (t >= 0.85) {
      out.push({ recipe, score: 1 + t, reason: t === 1 ? "Sama nimi" : "Lähes sama nimi" });
    } else if (j >= 0.75) {
      out.push({ recipe, score: j, reason: `Lähes samat ainekset (${Math.round(j * 100)} %)` });
    }
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 3);
}
