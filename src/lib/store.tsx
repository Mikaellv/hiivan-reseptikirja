// The baker's own data, kept in localStorage. Built-in data is never written to storage.
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { CatalogItem, Ingredient, Recipe, UserData } from "../types";
import { BUILTIN_CATALOG, BUILTIN_PAIRS, FAMILY_LABELS } from "../data/ingredients";
import { BUILTIN_RECIPES } from "../data/recipes";
import { buildCatalog, buildGraph, type Catalog, type Graph } from "./graph";

const STORAGE_KEY = "hiivan-reseptikirja/v1";
const collator = new Intl.Collator("fi");
const BUILTIN_IDS = new Set(BUILTIN_RECIPES.map((r) => r.id));

/**
 * "unavailable": localStorage cannot be read or written here.
 * "corrupt": saved data exists but cannot be parsed. It is left in storage until the baker imports or resets.
 */
export type StorageProblem = "unavailable" | "corrupt" | null;

export interface StoreValue {
  recipes: Recipe[]; // built-ins minus hiddenBuiltins, with user copies replacing same-id built-ins, plus user recipes; sorted by title
  getRecipe(id: string): Recipe | undefined;
  catalog: Catalog; // buildCatalog([...BUILTIN_CATALOG, ...user.ingredients])
  graph: Graph; // buildGraph(catalog, recipes, [...BUILTIN_PAIRS, ...user.pairs])
  user: UserData;
  storageProblem: StorageProblem; // null when storage works
  storageOk: boolean; // storageProblem === null, kept for older callers
  saveRecipe(recipe: Recipe): void; // insert or replace by id in user.recipes; sets updatedAt (and createdAt if new)
  deleteRecipe(id: string): void; // removes the user copy; a built-in with this id is hidden for good
  addIngredient(item: CatalogItem, pairsWith: string[]): void;
  exportJson(): string;
  importJson(text: string): string | null; // returns a Finnish error message, or null on success
  resetAll(): void;
  // Every mutator builds the next state from the latest state (a ref), so calls in the same tick do not drop writes.
}

const EMPTY_USER: UserData = { version: 1, recipes: [], hiddenBuiltins: [], ingredients: [], pairs: [] };

type Parsed = { ok: true; data: UserData } | { ok: false; error: string };

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function strList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

function normalizeIngredient(raw: unknown): Ingredient | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.name !== "string") return null;
  return {
    name: r.name,
    amount: typeof r.amount === "number" && Number.isFinite(r.amount) ? r.amount : null,
    unit: str(r.unit),
    isFlour: r.isFlour === true,
    group: typeof r.group === "string" && r.group !== "" ? r.group : null,
  };
}

function normalizeRecipe(raw: Record<string, unknown>): Recipe {
  const now = new Date().toISOString();
  const ingredients = Array.isArray(raw.ingredients)
    ? raw.ingredients.map(normalizeIngredient).filter((i): i is Ingredient => i !== null)
    : [];
  return {
    id: String(raw.id),
    title: String(raw.title),
    description: str(raw.description),
    taste: raw.taste === "salty" ? "salty" : "sweet",
    category: str(raw.category),
    flavours: strList(raw.flavours),
    servings: str(raw.servings),
    ingredients,
    steps: strList(raw.steps),
    source: typeof raw.source === "string" ? raw.source : null,
    builtin: raw.builtin === true,
    createdAt: str(raw.createdAt, now),
    updatedAt: str(raw.updatedAt, now),
  };
}

/** Checks and normalises a parsed backup. Only version 1 with the four array fields is accepted. */
export function parseUserData(value: unknown): Parsed {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, error: "Tiedosto ei ole Hiivan reseptikirjan varmuuskopio." };
  }
  const v = value as Record<string, unknown>;
  if (v.version !== 1) return { ok: false, error: "Varmuuskopion versio ei ole tuettu." };
  if (!Array.isArray(v.recipes) || !Array.isArray(v.hiddenBuiltins) || !Array.isArray(v.ingredients) || !Array.isArray(v.pairs)) {
    return { ok: false, error: "Varmuuskopiosta puuttuu tietoja." };
  }
  // Same id twice: the last one wins.
  const recipeById = new Map<string, Recipe>();
  for (const r of v.recipes) {
    if (!r || typeof r !== "object") return { ok: false, error: "Varmuuskopion reseptit ovat virheellisiä." };
    const rec = r as Record<string, unknown>;
    const valid =
      typeof rec.id === "string" &&
      rec.id.trim() !== "" &&
      typeof rec.title === "string" &&
      Array.isArray(rec.ingredients) &&
      Array.isArray(rec.steps);
    if (!valid) return { ok: false, error: "Varmuuskopion reseptit ovat virheellisiä." };
    const recipe = normalizeRecipe(rec);
    recipeById.set(recipe.id, recipe);
  }
  const recipes = [...recipeById.values()];
  const ingredients: CatalogItem[] = [];
  for (const item of v.ingredients) {
    if (!item || typeof item !== "object") continue;
    const i = item as Record<string, unknown>;
    if (typeof i.name !== "string" || typeof i.family !== "string") continue;
    // Unknown families would break the colours and the legend, so the ingredient is dropped.
    if (!Object.prototype.hasOwnProperty.call(FAMILY_LABELS, i.family)) continue;
    ingredients.push({
      name: i.name,
      family: i.family as CatalogItem["family"],
      aliases: strList(i.aliases),
      ...(i.staple === true ? { staple: true } : {}),
    });
  }
  const pairs: [string, string][] = [];
  for (const p of v.pairs) {
    if (Array.isArray(p) && typeof p[0] === "string" && typeof p[1] === "string") pairs.push([p[0], p[1]]);
  }
  return {
    ok: true,
    data: {
      version: 1,
      recipes,
      hiddenBuiltins: strList(v.hiddenBuiltins),
      ingredients,
      pairs,
    },
  };
}

interface Loaded {
  user: UserData;
  problem: StorageProblem;
}

function loadUser(): Loaded {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return { user: EMPTY_USER, problem: "unavailable" };
  }
  if (raw === null) return { user: EMPTY_USER, problem: null };
  try {
    const parsed = parseUserData(JSON.parse(raw));
    // Unreadable data is not written over: the baker's old data stays in storage.
    return parsed.ok ? { user: parsed.data, problem: null } : { user: EMPTY_USER, problem: "corrupt" };
  } catch {
    return { user: EMPTY_USER, problem: "corrupt" };
  }
}

function writeUser(user: UserData): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return true;
  } catch {
    return false;
  }
}

interface StoreState {
  user: UserData;
  storageProblem: StorageProblem;
  // false while the stored data could not be read, so ordinary edits never overwrite it
  writable: boolean;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(() => {
    const loaded = loadUser();
    return { user: loaded.user, storageProblem: loaded.problem, writable: loaded.problem === null };
  });
  const { user, storageProblem } = state;

  // The latest state, updated synchronously, so that two mutators in one tick build on each other.
  const latest = useRef<StoreState>(state);

  // Every mutator goes through here. build() receives the latest user data and returns the next one.
  // The write to storage happens inside the same update, so what is saved matches what is shown.
  function apply(build: (prev: UserData) => UserData, force = false) {
    const prev = latest.current;
    const next = build(prev.user);
    let nextState: StoreState;
    if (!force && !prev.writable) {
      // Storage was not readable (or held data we could not parse): keep the stored copy as it is.
      nextState = { ...prev, user: next };
    } else if (writeUser(next)) {
      nextState = { user: next, storageProblem: null, writable: true };
    } else {
      nextState = { user: next, storageProblem: "unavailable", writable: force ? false : prev.writable };
    }
    latest.current = nextState;
    setState(nextState);
  }

  const { recipes, byId } = useMemo(() => {
    const hidden = new Set(user.hiddenBuiltins);
    const map = new Map<string, Recipe>();
    for (const r of BUILTIN_RECIPES) if (!hidden.has(r.id)) map.set(r.id, r);
    for (const r of user.recipes) map.set(r.id, r);
    const list = [...map.values()].sort((a, b) => collator.compare(a.title, b.title));
    return { recipes: list, byId: new Map(list.map((r) => [r.id, r] as const)) };
  }, [user]);

  const catalog = useMemo(() => buildCatalog([...BUILTIN_CATALOG, ...user.ingredients]), [user.ingredients]);
  const graph = useMemo(
    () => buildGraph(catalog, recipes, [...BUILTIN_PAIRS, ...user.pairs]),
    [catalog, recipes, user.pairs],
  );

  function saveRecipe(recipe: Recipe) {
    apply((prev) => {
      const now = new Date().toISOString();
      const existing = prev.recipes.find((r) => r.id === recipe.id);
      const saved: Recipe = {
        ...recipe,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
      };
      return {
        ...prev,
        recipes: existing
          ? prev.recipes.map((r) => (r.id === recipe.id ? saved : r))
          : [...prev.recipes, saved],
      };
    });
  }

  function deleteRecipe(id: string) {
    apply((prev) => {
      const hide = BUILTIN_IDS.has(id) && !prev.hiddenBuiltins.includes(id);
      return {
        ...prev,
        recipes: prev.recipes.filter((r) => r.id !== id),
        hiddenBuiltins: hide ? [...prev.hiddenBuiltins, id] : prev.hiddenBuiltins,
      };
    });
  }

  function addIngredient(item: CatalogItem, pairsWith: string[]) {
    apply((prev) => {
      const isNew =
        !BUILTIN_CATALOG.some((i) => i.name === item.name) && !prev.ingredients.some((i) => i.name === item.name);
      const key = (a: string, b: string) => [a, b].sort().join("\u0000");
      const known = new Set(prev.pairs.map(([a, b]) => key(a, b)));
      const newPairs: [string, string][] = [];
      for (const p of pairsWith) {
        if (p === item.name || known.has(key(item.name, p))) continue;
        known.add(key(item.name, p));
        newPairs.push([item.name, p]);
      }
      return {
        ...prev,
        ingredients: isNew ? [...prev.ingredients, item] : prev.ingredients,
        pairs: [...prev.pairs, ...newPairs],
      };
    });
  }

  function exportJson(): string {
    return JSON.stringify(latest.current.user, null, 2);
  }

  function importJson(text: string): string | null {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return "Tiedosto ei ole kelvollinen JSON-tiedosto.";
    }
    const result = parseUserData(parsed);
    if (!result.ok) return result.error;
    const data = result.data;
    // A deleted built-in recipe stays deleted, even when the backup is older than the delete.
    apply((prev) => ({ ...data, hiddenBuiltins: [...new Set([...prev.hiddenBuiltins, ...data.hiddenBuiltins])] }), true);
    return null;
  }

  // Removes the baker's own data. Deleted built-in recipes stay deleted, like deleted own recipes.
  function resetAll() {
    apply((prev) => ({ ...EMPTY_USER, hiddenBuiltins: prev.hiddenBuiltins }), true);
  }

  const value = useMemo<StoreValue>(
    () => ({
      recipes,
      getRecipe: (id: string) => byId.get(id),
      catalog,
      graph,
      user,
      storageProblem,
      storageOk: storageProblem === null,
      saveRecipe,
      deleteRecipe,
      addIngredient,
      exportJson,
      importJson,
      resetAll,
    }),
    // The mutators only use refs and the state setter, so they stay valid between renders.
    [recipes, byId, catalog, graph, user, storageProblem],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}

/** A new id for a recipe or an ingredient. Falls back when crypto.randomUUID is missing (plain http over a LAN). */
export function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
