import { useEffect } from "react";
import TabBar from "./components/TabBar";
import { useRoute } from "./lib/router";
import Flavours from "./pages/Flavours";
import FolderView from "./pages/FolderView";
import Home from "./pages/Home";
import RecipeEdit from "./pages/RecipeEdit";
import RecipeView from "./pages/RecipeView";
import Recipes from "./pages/Recipes";
import Settings from "./pages/Settings";
import Trash from "./pages/Trash";

/**
 * Routes: / · /reseptit · /resepti/:id · /uusi · /muokkaa/:id · /kansio/:id · /poistetut · /maut · /asetukset.
 * Anything else is Home.
 */
function Screen({ parts }: { parts: string[] }) {
  const [first, second] = parts;
  if (first === "reseptit") return <Recipes />;
  if (first === "resepti" && second) return <RecipeView id={second} />;
  if (first === "uusi") return <RecipeEdit />;
  if (first === "muokkaa" && second) return <RecipeEdit id={second} />;
  if (first === "kansio" && second) return <FolderView id={second} />;
  if (first === "poistetut") return <Trash />;
  if (first === "maut") return <Flavours />;
  if (first === "asetukset") return <Settings />;
  return <Home />;
}

export default function App() {
  const { path, parts } = useRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <div className="app">
      <main className="main">
        <div className="route" key={path}>
          <Screen parts={parts} />
        </div>
      </main>
      <TabBar />
    </div>
  );
}
