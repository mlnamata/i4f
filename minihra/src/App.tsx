import { lazy, Suspense, useEffect, useState } from "react";
import type { GameLog } from "../engine/index.ts";
import { hasBackend } from "./lib/config";
import { loadGame, saveGame, type SavedGame } from "./lib/storage";
import { Home } from "./screens/Home";
import { JuniorGame } from "./screens/JuniorGame";
import { Results } from "./screens/Results";
import { JuniorSetupScreen, StandardSetupScreen } from "./screens/Setup";
import { StandardGame } from "./screens/StandardGame";

const Teacher = lazy(() => import("./screens/Teacher"));
const League = lazy(() => import("./screens/League"));

type View =
  | { name: "home" }
  | { name: "setup"; mode: SavedGame["mode"] }
  | { name: "play"; game: SavedGame }
  | { name: "results"; log: GameLog };

function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  if (hasBackend && hash.startsWith("#/ucitel"))
    return (
      <Suspense>
        <Teacher />
      </Suspense>
    );
  if (hasBackend && hash === "#/liga")
    return (
      <Suspense>
        <League />
      </Suspense>
    );
  return <Game />;
}

function Game() {
  const [view, setView] = useState<View>({ name: "home" });
  const home = () => setView({ name: "home" });

  function start(game: SavedGame) {
    saveGame(game);
    setView({ name: "play", game });
  }

  function finish(log: GameLog) {
    saveGame(null);
    setView({ name: "results", log });
  }

  switch (view.name) {
    case "home": {
      const saved = loadGame();
      return (
        <Home
          saved={saved}
          onContinue={() => saved && setView({ name: "play", game: saved })}
          onMode={(mode) => setView({ name: "setup", mode })}
        />
      );
    }
    case "setup":
      return view.mode === "standard" ? (
        <StandardSetupScreen
          onBack={home}
          onStart={(setup) => start({ mode: "standard", setup, decisions: [] })}
        />
      ) : (
        <JuniorSetupScreen
          onBack={home}
          onStart={(setup) => start({ mode: "junior", setup, decisions: [] })}
        />
      );
    case "play": {
      const { game } = view;
      return game.mode === "standard" ? (
        <StandardGame
          setup={game.setup}
          saved={game.decisions}
          onProgress={(decisions) => saveGame({ ...game, decisions })}
          onDone={finish}
        />
      ) : (
        <JuniorGame
          setup={game.setup}
          saved={game.decisions}
          onProgress={(decisions) => saveGame({ ...game, decisions })}
          onDone={finish}
        />
      );
    }
    case "results":
      return <Results log={view.log} onAgain={home} />;
  }
}
