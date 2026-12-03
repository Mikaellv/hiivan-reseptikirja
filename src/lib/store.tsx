// The baker's own data, kept in localStorage. Built-in data is never written to storage.
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { CatalogItem, Folder, Ingredient, Recipe, TrashItem, UserData } from "../types";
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
  trash: TrashItem[]; // deleted recipes, newest first (same as user.trash)
  folders: Folder[]; // the baker's folders (same as user.folders)
  deleteRecipe(id: string): void; // moves the recipe to the trash; a built-in with this id is hidden until restored
  restoreRecipe(id: string): void; // puts a trashed recipe back (and un-hides a built-in)
  purgeRecipe(id: string): void; // removes a trashed recipe for good; a built-in stays hidden
  emptyTrash(): void; // purges every trashed recipe
  createFolder(name: string, owner: string): string; // makes a folder and returns its id
  updateFolder(id: string, name: string, owner: string): void; // renames a folder or changes its owner
  deleteFolder(id: string): void; // removes the folder only, not its recipes
  toggleInFolder(folderId: string, recipeId: string): void; // adds the recipe to the folder, or removes it if already there
  addIngredient(item: CatalogItem, pairsWith: string[]): void;
  exportJson(): string;
  importJson(text: string): string | null; // returns a Finnish error message, or null on success
  resetAll(): void;
  // Every mutator builds the next state from the latest state (a ref), so calls in the same tick do not drop writes.
}

const EMPTY_USER: UserData = {
  version: 1,
  recipes: [],
  hiddenBuiltins: [],
  ingredients: [],
  pairs: [],
  trash: [],
  folders: [],
  lastOwner: "",
};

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

/** The minimum a recipe needs to be read from a backup or storage. */
function isRecipeLike(rec: Record<string, unknown>): boolean {
  return (
    typeof rec.id === "string" &&
    rec.id.trim() !== "" &&
    typeof rec.title === "string" &&
    Array.isArray(rec.ingredients) &&
    Array.isArray(rec.steps)
  );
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
    if (!isRecipeLike(rec)) return { ok: false, error: "Varmuuskopion reseptit ovat virheellisiä." };
    const recipe = normalizeRecipe(rec);
    recipeById.set(recipe.id, recipe);
  }
  const recipes = [...recipeById.values()];
  // Older backups have no trash, folders or lastOwner. Bad items are skipped, not treated as a failed import.
  const trashById = new Map<string, TrashItem>();
  if (Array.isArray(v.trash)) {
    for (const item of v.trash) {
      if (!item || typeof item !== "object") continue;
      const t = item as Record<string, unknown>;
      if (typeof t.id !== "string" || t.id.trim() === "") continue;
      if (typeof t.title !== "string" || typeof t.deletedAt !== "string") continue;
      let recipe: Recipe | null = null;
      if (t.recipe !== null) {
        if (!t.recipe || typeof t.recipe !== "object") continue;
        const rec = t.recipe as Record<string, unknown>;
        if (!isRecipeLike(rec)) continue;
        // The trash row is keyed by the item id, so the recipe must carry the same id.
        recipe = { ...normalizeRecipe(rec), id: t.id };
      } else if (!BUILTIN_IDS.has(t.id)) {
        // Only a built-in can be trashed without its own data; anything else has nothing to restore.
        continue;
      }
      trashById.set(t.id, { id: t.id, title: t.title, deletedAt: t.deletedAt, recipe });
    }
  }
  // Same id twice: the last one wins.
  const folderById = new Map<string, Folder>();
  if (Array.isArray(v.folders)) {
    const now = new Date().toISOString();
    for (const item of v.folders) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      if (typeof f.id !== "string" || typeof f.name !== "string" || typeof f.owner !== "string") continue;
      const id = f.id.trim();
      const name = f.name.trim();
      if (id === "" || name === "") continue;
      folderById.set(id, {
        id,
        name,
        owner: f.owner,
        recipeIds: strList(f.recipeIds),
        createdAt: str(f.createdAt, now),
      });
    }
  }
  const folders = [...folderById.values()];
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
      trash: [...trashById.values()],
      folders,
      lastOwner: str(v.lastOwner),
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

  // Deleting only moves the recipe to the trash, so the baker can restore it.
  function deleteRecipe(id: string) {
    apply((prev) => {
      const copy = prev.recipes.find((r) => r.id === id) ?? null;
      const title = copy?.title ?? BUILTIN_RECIPES.find((r) => r.id === id)?.title;
      if (title === undefined) return prev;
      const hide = BUILTIN_IDS.has(id) && !prev.hiddenBuiltins.includes(id);
      const item: TrashItem = { id, title, deletedAt: new Date().toISOString(), recipe: copy };
      return {
        ...prev,
        recipes: prev.recipes.filter((r) => r.id !== id),
        hiddenBuiltins: hide ? [...prev.hiddenBuiltins, id] : prev.hiddenBuiltins,
        trash: [item, ...prev.trash.filter((t) => t.id !== id)],
      };
    });
  }

  function restoreRecipe(id: string) {
    apply((prev) => {
      const item = prev.trash.find((t) => t.id === id);
      if (!item) return prev;
      return {
        ...prev,
        trash: prev.trash.filter((t) => t.id !== id),
        hiddenBuiltins: prev.hiddenBuiltins.filter((h) => h !== id),
        recipes: item.recipe ? [...prev.recipes.filter((r) => r.id !== id), item.recipe] : prev.recipes,
      };
    });
  }

  // Folders keep the id of a purged recipe out of their lists, so no stale ids pile up.
  function purgeRecipe(id: string) {
    apply((prev) => ({
      ...prev,
      trash: prev.trash.filter((t) => t.id !== id),
      folders: prev.folders.map((f) => ({ ...f, recipeIds: f.recipeIds.filter((r) => r !== id) })),
    }));
  }

  function emptyTrash() {
    apply((prev) => {
      const gone = new Set(prev.trash.map((t) => t.id));
      return {
        ...prev,
        trash: [],
        folders: prev.folders.map((f) => ({ ...f, recipeIds: f.recipeIds.filter((r) => !gone.has(r)) })),
      };
    });
  }

  function createFolder(name: string, owner: string): string {
    const id = newId();
    const trimmedOwner = owner.trim();
    apply((prev) => {
      const folder: Folder = {
        id,
        name: name.trim(),
        owner: trimmedOwner,
        recipeIds: [],
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        folders: [...prev.folders, folder],
        lastOwner: trimmedOwner !== "" ? trimmedOwner : prev.lastOwner,
      };
    });
    return id;
  }

  function updateFolder(id: string, name: string, owner: string) {
    const trimmedOwner = owner.trim();
    apply((prev) => ({
      ...prev,
      folders: prev.folders.map((f) => (f.id === id ? { ...f, name: name.trim(), owner: trimmedOwner } : f)),
      lastOwner: trimmedOwner !== "" ? trimmedOwner : prev.lastOwner,
    }));
  }

  function deleteFolder(id: string) {
    apply((prev) => ({ ...prev, folders: prev.folders.filter((f) => f.id !== id) }));
  }

  function toggleInFolder(folderId: string, recipeId: string) {
    apply((prev) => ({
      ...prev,
      folders: prev.folders.map((f) => {
        if (f.id !== folderId) return f;
        const has = f.recipeIds.includes(recipeId);
        return { ...f, recipeIds: has ? f.recipeIds.filter((r) => r !== recipeId) : [...f.recipeIds, recipeId] };
      }),
    }));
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
    // Trash from this device stays too, unless the backup has the same recipe, so a built-in deleted here can still be restored.
    apply((prev) => {
      const inBackupTrash = new Set(data.trash.map((t) => t.id));
      const inBackupRecipes = new Set(data.recipes.map((r) => r.id));
      const keptTrash = prev.trash.filter((t) => !inBackupTrash.has(t.id) && !inBackupRecipes.has(t.id));
      return {
        ...data,
        hiddenBuiltins: [...new Set([...prev.hiddenBuiltins, ...data.hiddenBuiltins])],
        trash: [...data.trash, ...keptTrash],
        // An older backup has no name here, so keep the one this device already has.
        lastOwner: data.lastOwner !== "" ? data.lastOwner : prev.lastOwner,
      };
    }, true);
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
      trash: user.trash,
      folders: user.folders,
      deleteRecipe,
      restoreRecipe,
      purgeRecipe,
      emptyTrash,
      createFolder,
      updateFolder,
      deleteFolder,
      toggleInFolder,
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
