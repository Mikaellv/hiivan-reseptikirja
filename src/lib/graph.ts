// Ingredient names, the flavour graph and pairing suggestions. No AI: the graph is built from
// the recipes (ingredients that appear together) and from the pairing lists.
import type { CatalogItem, Recipe } from "../types";

export interface Catalog {
  items: Map<string, CatalogItem>; // canonical name -> item
  lookup: Map<string, string>; // any known form -> canonical name
}

export function buildCatalog(items: CatalogItem[]): Catalog {
  const map = new Map<string, CatalogItem>();
  const lookup = new Map<string, string>();
  for (const item of items) {
    map.set(item.name, item);
    for (const form of [item.name, ...item.aliases]) {
      const key = cleanName(form);
      if (key && !lookup.has(key)) lookup.set(key, item.name);
    }
  }
  return { items: map, lookup };
}

/** Lower case, without notes in brackets or after a comma, single spaces. */
export function cleanName(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .split(",")[0]
    .replace(/[^a-zåäöé0-9 -]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Finnish plural, partitive and genitive endings, tried when a word is not known as such.
const ENDINGS = ["ta", "tä", "ja", "jä", "ia", "iä", "t", "a", "ä", "n"];

/**
 * Finds the canonical ingredient for a name typed in a recipe, e.g. "kylmää voita" gives "voi"
 * and "raastettu appelsiinin kuori" gives "appelsiini". Returns null for an unknown ingredient.
 */
export function resolve(catalog: Catalog, raw: string): string | null {
  const base = cleanName(raw);
  if (!base) return null;
  const words = base.split(" ");
  const candidates: string[] = [];
  for (let k = 0; k < words.length; k++) candidates.push(words.slice(k).join(" "));
  for (let k = words.length - 1; k > 0; k--) candidates.push(words.slice(0, k).join(" "));
  for (const c of candidates) {
    const hit = catalog.lookup.get(c);
    if (hit) return hit;
  }
  for (const c of candidates) {
    for (const end of ENDINGS) {
      if (c.length - end.length >= 3 && c.endsWith(end)) {
        const hit = catalog.lookup.get(c.slice(0, -end.length));
        if (hit) return hit;
      }
    }
  }
  return null;
}

/** Canonical ingredient names of a recipe. Unknown names are kept as cleaned text. */
export function ingredientSet(catalog: Catalog, recipe: Pick<Recipe, "ingredients">): Set<string> {
  const set = new Set<string>();
  for (const ing of recipe.ingredients) {
    const name = resolve(catalog, ing.name) ?? cleanName(ing.name);
    if (name) set.add(name);
  }
  return set;
}

export interface Graph {
  edges: Map<string, Map<string, number>>;
  degree: Map<string, number>;
  recipesBy: Map<string, string[]>; // canonical name -> recipe ids
}

const PAIR_WEIGHT = 3; // a stated pairing counts as much as three shared recipes

export function buildGraph(catalog: Catalog, recipes: Recipe[], pairs: [string, string][]): Graph {
  const edges = new Map<string, Map<string, number>>();
  const recipesBy = new Map<string, string[]>();
  const add = (a: string, b: string, w: number) => {
    if (a === b) return;
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      let row = edges.get(x);
      if (!row) edges.set(x, (row = new Map()));
      row.set(y, (row.get(y) ?? 0) + w);
    }
  };

  for (const recipe of recipes) {
    const names = [...ingredientSet(catalog, recipe)].filter((n) => catalog.items.has(n));
    for (const n of names) {
      const list = recipesBy.get(n) ?? [];
      list.push(recipe.id);
      recipesBy.set(n, list);
    }
    const flavours = names.filter((n) => !catalog.items.get(n)?.staple);
    for (let i = 0; i < flavours.length; i++) {
      for (let j = i + 1; j < flavours.length; j++) add(flavours[i], flavours[j], 1);
    }
  }
  for (const [a, b] of pairs) {
    const x = resolve(catalog, a);
    const y = resolve(catalog, b);
    if (x && y) add(x, y, PAIR_WEIGHT);
  }

  const degree = new Map<string, number>();
  for (const [n, row] of edges) degree.set(n, [...row.values()].reduce((s, w) => s + w, 0));
  return { edges, degree, recipesBy };
}

export interface Suggestion {
  name: string;
  score: number;
  via: string[]; // selected ingredients it is linked to, strongest first
}

/**
 * Flavours that go with everything already chosen. Each candidate scores the sum of its links
 * to the chosen ingredients, divided by the square root of all its links, so that hubs such as
 * vanilla do not win every time. Staples are never suggested.
 */
export function suggest(graph: Graph, catalog: Catalog, selected: string[], limit = 8): Suggestion[] {
  const chosen = new Set(selected);
  const scores = new Map<string, { sum: number; via: [string, number][] }>();
  for (const s of chosen) {
    for (const [n, w] of graph.edges.get(s) ?? []) {
      if (chosen.has(n) || catalog.items.get(n)?.staple) continue;
      const entry = scores.get(n) ?? { sum: 0, via: [] };
      entry.sum += w;
      entry.via.push([s, w]);
      scores.set(n, entry);
    }
  }
  return [...scores.entries()]
    .map(([name, { sum, via }]) => ({
      name,
      // Linking to more of the chosen ingredients counts extra.
      score: (sum * via.length) / Math.sqrt((graph.degree.get(name) ?? 1) + 1),
      via: via.sort((a, b) => b[1] - a[1]).map(([v]) => v),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** Strongest neighbours of one ingredient, staples left out. */
export function neighbours(graph: Graph, catalog: Catalog, name: string, limit = 10): [string, number][] {
  return [...(graph.edges.get(name) ?? [])]
    .filter(([n]) => !catalog.items.get(n)?.staple)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}
