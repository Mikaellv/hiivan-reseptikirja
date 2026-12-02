import { useId, useMemo } from "react";
import { useStore } from "../lib/store";
import "../editor.css";

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  id?: string;
  ariaLabel?: string;
}

const collator = new Intl.Collator("fi");

/** Text input that suggests every catalogue name (not the aliases) as the baker types. */
export default function IngredientInput({ value, onChange, placeholder, id, ariaLabel }: Props) {
  const { catalog } = useStore();
  const reactId = useId();
  const listId = `${reactId}-ingredients`;
  const names = useMemo(() => [...catalog.items.keys()].sort(collator.compare), [catalog]);

  return (
    <>
      <input
        type="text"
        id={id}
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        list={listId}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
      />
      <datalist id={listId}>
        {names.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </>
  );
}
