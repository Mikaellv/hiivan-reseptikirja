import { useEffect, useState } from "react";

interface Props {
  label: string;
  confirmLabel: string;
  onConfirm: () => void;
  className?: string;
}

/**
 * A button that needs a second tap to run a destructive action.
 * It returns to its first state after four seconds without a second tap.
 */
export default function ConfirmButton({ label, confirmLabel, onConfirm, className }: Props) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(timer);
  }, [armed]);

  function handleClick() {
    if (!armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    onConfirm();
  }

  return (
    <button
      type="button"
      className={`btn ${className ?? "btn-danger-soft"}${armed ? " is-armed" : ""}`}
      onClick={handleClick}
    >
      {armed ? confirmLabel : label}
    </button>
  );
}
