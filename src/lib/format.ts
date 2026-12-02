/** Formats a number with a Finnish decimal comma. */
export function formatNumber(value: number, maxDecimals = 1): string {
  return value.toLocaleString("fi-FI", { maximumFractionDigits: maxDecimals });
}

/** Formats an ingredient amount, e.g. "500 g" or "maun mukaan" for null. */
export function formatAmount(amount: number | null, unit: string): string {
  if (amount === null) return "maun mukaan";
  return unit ? `${formatNumber(amount)} ${unit}` : formatNumber(amount);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("fi-FI", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Formats minutes as "25 min" or "1 h 30 min". */
export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${formatNumber(minutes, 0)} min`;
  const hours = Math.floor(minutes / 60);
  const rest = Math.round(minutes % 60);
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Formats seconds as m:ss, or h:mm:ss from one hour up. */
export function formatClock(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
}

/** Parses a number typed with a Finnish comma. Returns null for empty or invalid input. */
export function parseNumber(input: string): number | null {
  const normalized = input.trim().replace(",", ".");
  if (normalized === "") return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function errorMessage(err: unknown): string {
  if (err instanceof Error && err.message) return err.message;
  return "Jokin meni pieleen. Yritä uudelleen.";
}

export function greetingFor(hour: number): string {
  if (hour < 11) return "Huomenta";
  if (hour < 17) return "Päivää";
  return "Iltaa";
}
