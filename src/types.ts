// Data types for the offline recipe book. Nothing here talks to a server.

export type Taste = "sweet" | "salty";

export interface Ingredient {
  name: string; // as written in the recipe, e.g. "voi (huoneenlämpöinen)"
  amount: number | null; // null means "maun mukaan"
  unit: string; // "g", "ml", "dl", "tl", "rkl", "kpl" or ""
  isFlour: boolean; // counts toward the baker's percentage flour total
  group: string | null; // e.g. "Taikina", "Täyte"
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  taste: Taste;
  category: string;
  flavours: string[];
  servings: string;
  ingredients: Ingredient[];
  steps: string[];
  source: string | null;
  builtin: boolean; // true for recipes that ship with the app
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export type Family =
  | "jauhot"
  | "neste"
  | "rasva"
  | "sokeri"
  | "kohote"
  | "muna"
  | "mauste"
  | "yrtti"
  | "marja"
  | "hedelmä"
  | "pähkinä"
  | "suklaa"
  | "juusto"
  | "liha"
  | "kasvis"
  | "muu";

/** One ingredient in the catalogue: a node in the flavour graph. */
export interface CatalogItem {
  name: string; // canonical name, lower case
  family: Family;
  aliases: string[]; // other spellings and inflected forms
  staple?: boolean; // basics like flour, sugar and salt are left out of flavour suggestions
}

/** A deleted recipe that can still be restored. */
export interface TrashItem {
  id: string; // the recipe id
  title: string; // shown in the list
  deletedAt: string; // ISO
  recipe: Recipe | null; // the baker's own data for it (own recipe or edited copy of a built-in); null for an unedited built-in
}

/** A folder the baker made. */
export interface Folder {
  id: string;
  name: string;
  owner: string; // who made the folder, typed in by the baker
  recipeIds: string[]; // order of adding; ids may point to deleted recipes, those are not shown
  createdAt: string; // ISO
}

/** Everything the baker has added. The built-in data is never written to storage. */
export interface UserData {
  version: 1;
  recipes: Recipe[]; // own recipes, and edited copies of built-in ones (same id)
  hiddenBuiltins: string[]; // ids of built-in recipes the baker deleted
  ingredients: CatalogItem[]; // ingredients the baker added
  pairs: [string, string][]; // pairings the baker gave, canonical names
  trash: TrashItem[]; // deleted recipes, newest first
  folders: Folder[];
  lastOwner: string; // the name last typed as folder owner, used to prefill the next one
}
