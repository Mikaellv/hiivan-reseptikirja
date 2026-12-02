import type { Recipe } from "../types";
import { fromSeed } from "./seed";
import { SWEET } from "./sweet";
import { SALTY } from "./salty";

export const BUILTIN_RECIPES: Recipe[] = [...fromSeed("sweet", SWEET), ...fromSeed("salty", SALTY)];
