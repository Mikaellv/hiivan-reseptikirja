// Hash router. Works from file:// because nothing goes through the server.
import { useMemo, useSyncExternalStore, type ReactNode } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getSnapshot(): string {
  return window.location.hash;
}

function getServerSnapshot(): string {
  return "";
}

function safeDecode(part: string): string {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

/** The current route: "#/resepti/abc" gives path "/resepti/abc" and parts ["resepti", "abc"]. */
export function useRoute(): { path: string; parts: string[] } {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => {
    const raw = hash.replace(/^#/, "").split("?")[0];
    const parts = raw.split("/").filter(Boolean).map(safeDecode);
    return { path: parts.length ? `/${parts.join("/")}` : "/", parts };
  }, [hash]);
}

export function navigate(path: string): void {
  window.location.hash = `#${path}`;
}

export function Link({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a href={`#${to}`} className={className}>
      {children}
    </a>
  );
}
