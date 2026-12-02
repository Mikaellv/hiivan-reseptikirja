// Turns the short recipe texts in sweet.ts and salty.ts into Recipe objects.
import type { Recipe, Taste } from "../types";
import { parseIngredients } from "../lib/parse";

export interface SeedRecipe {
  id: string;
  title: string;
  category: string;
  flavours: string[];
  servings: string;
  description: string;
  ing: string; // see parseIngredients
  steps: string; // one step per line
}

const BUILT = "2026-12-01T00:00:00.000Z";

export function fromSeed(taste: Taste, seeds: SeedRecipe[]): Recipe[] {
  return seeds.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    taste,
    category: s.category,
    flavours: s.flavours,
    servings: s.servings,
    ingredients: parseIngredients(s.ing),
    steps: s.steps
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean),
    source: "Hiivan reseptikirja",
    builtin: true,
    createdAt: BUILT,
    updatedAt: BUILT,
  }));
}
