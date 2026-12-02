import type { Taste } from "../types";

export const SWEET_CATEGORIES = ["Pullat", "Piirakat", "Muffinit", "Kakut", "Keksit", "Leivokset", "Jälkiruoat"];

export const SALTY_CATEGORIES = [
  "Leivät",
  "Sämpylät",
  "Piirakat",
  "Pizzat ja focacciat",
  "Suolaiset leivonnaiset",
  "Piiraat ja quichet",
];

export const SWEET_FLAVOURS = [
  "kaneli",
  "kardemumma",
  "vanilja",
  "suklaa",
  "mustikka",
  "puolukka",
  "omena",
  "raparperi",
  "sitruuna",
  "appelsiini",
  "kahvi",
  "pähkinä",
  "mantelit",
  "karamelli",
  "toffee",
  "kookos",
  "vadelma",
  "mansikka",
  "inkivääri",
  "tumma rommi",
];

export const SALTY_FLAVOURS = [
  "juusto",
  "valkosipuli",
  "rosmariini",
  "timjami",
  "oliivi",
  "aurinkokuivattu tomaatti",
  "kinkku",
  "pekoni",
  "sipuli",
  "kumina",
  "tilli",
  "ruis",
  "siemenet",
  "pesto",
  "chili",
  "sieni",
  "pinaatti",
  "feta",
];

export const ALL_CATEGORIES = Array.from(new Set([...SWEET_CATEGORIES, ...SALTY_CATEGORIES]));

/** Units offered in the recipe editor. The empty unit means a plain count without unit. */



export function categoriesFor(taste: Taste): string[] {
  return taste === "sweet" ? SWEET_CATEGORIES : SALTY_CATEGORIES;
}

export function flavoursFor(taste: Taste): string[] {
  return taste === "sweet" ? SWEET_FLAVOURS : SALTY_FLAVOURS;
}

export function tasteLabel(taste: Taste): string {
  return taste === "sweet" ? "Makea" : "Suolainen";
}

export const APP_VERSION = "0.1.0";
