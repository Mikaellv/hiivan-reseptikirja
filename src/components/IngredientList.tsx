import { bakerPercent, flourTotal } from "../lib/bakers";
import { formatAmount, formatNumber } from "../lib/format";
import type { Ingredient } from "../types";

interface Props {
  ingredients: Ingredient[];
  showPercent?: boolean;
}

/** Read-only ingredient list grouped by the group field. Optionally shows baker's percentages. */
export default function IngredientList({ ingredients, showPercent = false }: Props) {
  const flour = flourTotal(ingredients);

  const groups: { name: string; rows: { ingredient: Ingredient; index: number }[] }[] = [];
  ingredients.forEach((ingredient, index) => {
    const name = ingredient.group?.trim() ?? "";
    let group = groups.find((g) => g.name === name);
    if (!group) {
      group = { name, rows: [] };
      groups.push(group);
    }
    group.rows.push({ ingredient, index });
  });

  return (
    <div className="ingredients">
      {groups.map((group) => (
        <div className="ingredients__group" key={group.name || "_"}>
          {group.name ? <h4 className="ingredients__title">{group.name}</h4> : null}
          <ul className="ingredient-list">
            {group.rows.map(({ ingredient, index }) => {
              const percent = showPercent ? bakerPercent(ingredient, flour) : null;
              return (
                <li className="ingredient-row" key={index}>
                  <span className="ingredient-row__name">
                    {ingredient.name}
                    {ingredient.isFlour ? <span className="badge">jauho</span> : null}
                  </span>
                  <span className="ingredient-row__amount">
                    {formatAmount(ingredient.amount, ingredient.unit)}
                    {percent !== null ? <span className="ingredient-row__percent">{formatNumber(percent)} %</span> : null}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
