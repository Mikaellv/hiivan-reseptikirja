// Scaling and baker's percentages. Same rules as the Leipuri Hiiva app.
import type { Ingredient, Recipe } from "../types";

export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** Grams and millilitres: whole numbers, or one decimal below 10. */
export function roundGrams(grams: number): number {
  return grams < 10 ? round1(grams) : Math.round(grams);
}

/** Spoons and decilitres: quarters below 10, whole numbers above. */
function roundCount(amount: number): number {
  return amount < 10 ? Math.round(amount * 4) / 4 : Math.round(amount);
}

/** Eggs and other pieces: halves below 3, whole pieces above, never zero. */
function roundPieces(amount: number): number {
  const rounded = amount < 3 ? Math.round(amount * 2) / 2 : Math.round(amount);
  return Math.max(rounded, 0.5);
}

export function scaleAmount(ing: Ingredient, factor: number): number | null {
  if (ing.amount === null) return null;
  const scaled = ing.amount * factor;
  if (ing.unit === "g" || ing.unit === "ml") return roundGrams(scaled);
  if (ing.unit === "kpl" || ing.unit === "") return roundPieces(scaled);
  return roundCount(scaled);
}

export function scaleIngredients(ingredients: Ingredient[], factor: number): Ingredient[] {
  if (!Number.isFinite(factor) || factor <= 0 || factor === 1) return ingredients;
  return ingredients.map((ing) => ({ ...ing, amount: scaleAmount(ing, factor) }));
}

/** Total flour in grams: the sum of ingredients with isFlour and unit "g". */
export function flourTotal(ingredients: Ingredient[]): number {
  return ingredients.reduce(
    (sum, ing) => (ing.isFlour && ing.unit === "g" && ing.amount !== null ? sum + ing.amount : sum),
    0,
  );
}

/** Baker's percentage of one gram ingredient, or null when it has none. */
export function bakerPercent(ing: Ingredient, flour: number): number | null {
  if (ing.unit !== "g" || ing.amount === null || flour <= 0) return null;
  return round1((ing.amount / flour) * 100);
}

/**
 * Pulls the leading number out of a servings text, e.g. "24 kpl" gives 24.
 * Used to scale by number of pieces.
 */
export function servingsCount(recipe: Pick<Recipe, "servings">): number | null {
  const m = recipe.servings.match(/(\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  const n = Number(m[1].replace(",", "."));
  return n > 0 ? n : null;
}

/** Replaces the number in the servings text with the scaled one. */
export function scaledServings(servings: string, factor: number): string {
  if (factor === 1) return servings;
  return servings.replace(/(\d+(?:[.,]\d+)?)/, (m) => {
    const n = Number(m.replace(",", ".")) * factor;
    return String(n < 10 ? round1(n) : Math.round(n)).replace(".", ",");
  });
}
