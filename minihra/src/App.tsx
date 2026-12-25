import { lazy, Suspense, useEffect, useState } from "react";
import type { GameLog } from "../engine/index.ts";
import { Stop } from "./components/Trouble";
import { hasBackend } from "./lib/config";
import { loadGame, saveGame, type SavedGame } from "./lib/storage";
import { Home } from "./screens/Home";
import { JuniorGame, resumeJunior } from "./screens/JuniorGame";
import { Results } from "./screens/Results";
import { JuniorSetupScreen, StandardSetupScreen } from "./screens/Setup";
import { resumeStandard, StandardGame } from "./screens/StandardGame";

const Teacher = lazy(() => import("./screens/Teacher"));
const League = lazy(() => import("./screens/League"));

type View =
  | { name: "home" }
  | { name: "setup"; mode: SavedGame["mode"] }
  | { name: "play"; game: SavedGame }
  | { name: "results"; log: GameLog };

/** Uloženou hru přehraje nanečisto. Poškozenou nebo ze staré verze zahodí. */
function playable(saved: SavedGame | null) {
  if (!saved) return null;
  try {
    if (saved.mode === "standard") resumeStandard(saved.setup, saved.decisions);
    else resumeJunior(saved.setup, saved.decisions);
    return saved;
  } catch {
    saveGame(null);
    return null;
  }
}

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
  const online = hash.startsWith("#/ucitel") || hash === "#/liga";
  if (online && !hasBackend) return <NotYet />;
  if (hash.startsWith("#/ucitel"))
    return (
      <Suspense>
        <Teacher />
      </Suspense>
    );
  if (hash === "#/liga")
    return (
      <Suspense>
        <League />
      </Suspense>
    );
  return <Game />;
}

function NotYet() {
  return (
    <Stop
      vec="hodiny"
      title="Ligu teprve otevřeme"
      text="Kódy tříd a žebříček spustíme se startem projektu na podzim 2027. Hrát se dá už teď, jen se výsledky nikam neposílají."
    >
      <a href="#/" className="btn btn-main">
        Zahrát si hru
      </a>
      <a href="/ke-stazeni#skoly" className="btn btn-line">
        Materiály pro hodinu
      </a>
    </Stop>
  );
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
      const saved = playable(loadGame());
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
          onQuit={home}
          onProgress={(decisions) => saveGame({ ...game, decisions })}
          onDone={finish}
        />
      ) : (
        <JuniorGame
          setup={game.setup}
          saved={game.decisions}
          onQuit={home}
          onProgress={(decisions) => saveGame({ ...game, decisions })}
          onDone={finish}
        />
      );
    }
    case "results":
      return <Results log={view.log} onAgain={home} />;
  }
}
