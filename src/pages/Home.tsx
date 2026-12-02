import { useEffect, useMemo, useState } from "react";
import HiivaSpeech from "../components/HiivaSpeech";
import RecipeCard from "../components/RecipeCard";
import { CAT_JOKES } from "../data/jokes";
import { greetingFor } from "../lib/format";
import { Link } from "../lib/router";
import { useStore } from "../lib/store";
import type { Recipe } from "../types";

const FALLBACK_JOKE = "Minulla ei ole vitsejä vielä. Olen liian laiska keksimään.";

/** A random joke index that is never the same as the previous one. Null when there are no jokes. */
function pickJoke(previous: number | null): number | null {
  const n = CAT_JOKES.length;
  if (n === 0) return null;
  if (n === 1) return 0;
  let next = Math.floor(Math.random() * (n - 1));
  if (previous !== null && next >= previous) next += 1;
  return next;
}

function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/** A small string hash (FNV-1a), so the daily pick is the same all day. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** The recipe with the lowest hash of day and id. It stays the same all day, and a new recipe does not shift the others. */
function dailyRecipe(recipes: Recipe[], day: string): Recipe | null {
  let best: Recipe | null = null;
  let bestScore = Infinity;
  for (const r of recipes) {
    const score = hash(day + r.id);
    if (score < bestScore) {
      best = r;
      bestScore = score;
    }
  }
  return best;
}

export default function Home() {
  const { recipes, user } = useStore();
  const [greeting] = useState(() => greetingFor(new Date().getHours()));
  const [today] = useState(() => dayKey(new Date()));
  const [joke, setJoke] = useState<number | null>(() => pickJoke(null));
  const [jokeCount, setJokeCount] = useState(0);
  const [talking, setTalking] = useState(false);

  // Hiiva talks for 1.6 s after each new joke. A new joke restarts the timer.
  useEffect(() => {
    if (jokeCount === 0) return;
    setTalking(true);
    const timer = window.setTimeout(() => setTalking(false), 1600);
    return () => window.clearTimeout(timer);
  }, [jokeCount]);

  const daily = useMemo(() => dailyRecipe(recipes, today), [recipes, today]);

  const own = useMemo(() => {
    const ids = new Set(user.recipes.map((r) => r.id));
    return recipes
      .filter((r) => ids.has(r.id))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 4);
  }, [recipes, user.recipes]);

  function nextJoke() {
    setJoke((prev) => pickJoke(prev));
    setJokeCount((c) => c + 1);
  }

  const jokeText = joke !== null ? CAT_JOKES[joke] : FALLBACK_JOKE;

  return (
    <div className="page">
      <header className="page-head">
        <h1>{greeting}!</h1>
      </header>
      <p className="muted">Kirjassa on {recipes.length} reseptiä.</p>

      <section className="home-hero">
        <HiivaSpeech mood={talking ? "talking" : "idle"} size={150}>
          {jokeText}
        </HiivaSpeech>
      </section>

      {CAT_JOKES.length > 0 ? (
        <button type="button" className="btn btn-soft btn-block" onClick={nextJoke}>
          Kerro toinen
        </button>
      ) : null}

      <div className="home-actions">
        <Link to="/reseptit" className="btn btn-primary btn-xl btn-block">
          Selaa reseptejä
        </Link>
        <Link to="/maut" className="btn btn-soft btn-block">
          Mitä leivotaan?
        </Link>
        <Link to="/uusi" className="btn btn-soft btn-block">
          Lisää oma resepti
        </Link>
      </div>

      {daily ? (
        <section className="home-recent">
          <h2 className="section-title">Päivän resepti</h2>
          <div className="recipe-grid recipe-grid--single">
            <RecipeCard recipe={daily} />
          </div>
        </section>
      ) : null}

      {own.length > 0 ? (
        <section className="home-recent">
          <h2 className="section-title">Omat reseptit</h2>
          <div className="recipe-grid">
            {own.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
