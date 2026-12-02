import { tasteLabel } from "../lib/constants";
import { Link } from "../lib/router";
import type { Recipe } from "../types";

/** A bread loaf, used as the cover of every recipe. */
export function BreadIcon() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
      <path d="M8 27c0-8 7-14 16-14s16 6 16 14v3a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="currentColor" opacity=".35" />
      <path d="M16 21l4 4M26 19l3 5M32 23l-2 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".5" />
    </svg>
  );
}

/** A recipe as a tile in the recipe grid. */
export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/resepti/${recipe.id}`} className="recipe-card">
      <div className="cover cover--empty recipe-card__media" aria-hidden="true">
        <BreadIcon />
        {!recipe.builtin ? <span className="badge badge--cover">oma</span> : null}
      </div>
      <div className="recipe-card__body">
        <h3>{recipe.title}</h3>
        <p className="recipe-card__meta">
          {tasteLabel(recipe.taste)} · {recipe.category}
        </p>
      </div>
    </Link>
  );
}
