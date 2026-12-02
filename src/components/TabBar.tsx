import type { ReactNode } from "react";
import { Link, useRoute } from "../lib/router";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const TABS = [
  {
    to: "/",
    label: "Koti",
    icon: (
      <Icon>
        <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
      </Icon>
    ),
  },
  {
    to: "/reseptit",
    label: "Reseptit",
    icon: (
      <Icon>
        <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
        <path d="M5 17a3 3 0 0 1 3-3h11" />
      </Icon>
    ),
  },
  {
    to: "/maut",
    label: "Maut",
    icon: (
      <Icon>
        <path d="M5 19C5 11 10 6 19 5c0 9-5 14-14 14z" />
        <path d="M5 19l8-8" />
      </Icon>
    ),
  },
  {
    to: "/asetukset",
    label: "Asetukset",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
      </Icon>
    ),
  },
];

/** The tab a route belongs to. Koti is active only on the exact home route. */
function activeTab(parts: string[]): string {
  const first = parts[0];
  if (!first) return "/";
  if (first === "reseptit" || first === "resepti" || first === "uusi" || first === "muokkaa") return "/reseptit";
  if (first === "maut") return "/maut";
  if (first === "asetukset") return "/asetukset";
  return "/";
}

/** Bottom tab bar with the four main screens. */
export default function TabBar() {
  const { parts } = useRoute();
  const active = activeTab(parts);
  return (
    <nav className="tabbar" aria-label="Päävalikko">
      <div className="tabbar__inner">
        {TABS.map((tab) => (
          <Link key={tab.to} to={tab.to} className={`tab${active === tab.to ? " is-active" : ""}`}>
            {tab.icon}
            <span>{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
