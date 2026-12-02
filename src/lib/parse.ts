import type { Ingredient } from "../types";
import { parseNumber } from "./format";

export const UNITS = ["g", "ml", "dl", "tl", "rkl", "kpl", ""];

/**
 * Parses ingredient lines in the short text form used by the built-in recipes and the
 * "paste as text" box in the editor:
 *
 *   Taikina:            a line ending in ":" starts a group
 *   500 g vehnäjauho*   amount, unit, name; "*" marks flour for baker's percentages
 *   2 kananmunaa        no unit
 *   - suola             "-" means "maun mukaan"
 */
export function parseIngredients(text: string): Ingredient[] {
  const out: Ingredient[] = [];
  let group: string | null = null;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.endsWith(":")) {
      group = line.slice(0, -1).trim() || null;
      continue;
    }
    let rest = line;
    let amount: number | null = null;
    let unit = "";
    if (rest.startsWith("- ")) {
      rest = rest.slice(2);
    } else {
      const m = rest.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s+(.*)$/);
      if (m) {
        amount = m[1].includes("/") ? fraction(m[1]) : parseNumber(m[1]);
        rest = m[2];
        const u = rest.match(/^(g|ml|dl|tl|rkl|kpl|l|kg)\s+(.*)$/i);
        if (u) {
          unit = u[1].toLowerCase();
          rest = u[2];
          if (unit === "l" && amount !== null) [unit, amount] = ["dl", amount * 10];
          if (unit === "kg" && amount !== null) [unit, amount] = ["g", amount * 1000];
        }
      }
    }
    const isFlour = rest.endsWith("*");
    const name = rest.replace(/\*$/, "").trim();
    if (name) out.push({ name, amount, unit, isFlour, group });
  }
  return out;
}

function fraction(text: string): number | null {
  const [a, b] = text.split("/").map(Number);
  return b ? a / b : null;
}

/** The inverse of parseIngredients, for the editor's text box. */
export function ingredientsToText(ingredients: Ingredient[]): string {
  const lines: string[] = [];
  let group: string | null = null;
  for (const ing of ingredients) {
    if (ing.group !== group) {
      group = ing.group;
      if (group) lines.push(`${group}:`);
    }
    const amount = ing.amount === null ? "-" : String(ing.amount).replace(".", ",");
    lines.push(`${amount} ${ing.unit ? ing.unit + " " : ""}${ing.name}${ing.isFlour ? "*" : ""}`);
  }
  return lines.join("\n");
}
