// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { STANDARD } from "./params.ts";
import { isSeed } from "./rng.ts";
import { applyAllocation, applyEvent, currentEvent, endOfYear, newGame, splitFree } from "./step.ts";
import {
  monthlyCosts,
  type Allocation,
  type GameState,
  type StandardSetup,
  type YearDecision,
} from "./state.ts";
import { scoreStandard, type GameResult } from "./score.ts";

export interface StandardLog extends StandardSetup {
  mode: "standard";
  years: YearDecision[];
}

/** Přehraje celou hru z rozhodnutí. Stejnou funkci volá prohlížeč i server. */
export function replayStandard(log: StandardLog): { state: GameState; result: GameResult } {
  if (!isSeed(log.seed)) throw new Error("Neplatný seed.");
  if (!Object.hasOwn(STANDARD.careers, log.career)) throw new Error("Neznámá cesta.");
  if (!Object.hasOwn(STANDARD.housing, log.housing)) throw new Error("Neznámé bydlení.");
  if (log.years.length !== STANDARD.years) throw new Error("Hra není dohraná.");
  let s = newGame({ seed: log.seed, career: log.career, housing: log.housing });
  for (const y of log.years) {
    s = applyAllocation(s, y);
    s = applyEvent(s, y.choice).state;
    s = endOfYear(s);
  }
  return { state: s, result: scoreStandard(s) };
}

export interface Player {
  allocate: (s: GameState) => Allocation;
  choose: (s: GameState) => string;
}

/** Odehraje hru podle strategie. Slouží k porovnání, rozboru a simulaci. */
export function autoPlay(setup: StandardSetup, player: Player): { state: GameState; log: StandardLog } {
  let s = newGame(setup);
  const years: YearDecision[] = [];
  while (s.phase !== "done") {
    const a = player.allocate(s);
    s = applyAllocation(s, a);
    const event = currentEvent(s);
    // Jen jednou za kolo: rozbor hry si při dotazu zapisuje, co se stalo.
    const asked = player.choose(s);
    const wanted = event.choices.find((c) => c.id === asked);
    const choice = wanted && !wanted.blocked?.(s) ? wanted : event.choices.find((c) => !c.blocked?.(s))!;
    years.push({ fun: a.fun, invest: a.invest, choice: choice.id });
    s = endOfYear(applyEvent(s, choice.id).state);
  }
  return { state: s, log: { mode: "standard", ...setup, years } };
}

/** Nejdřív rezerva na 6 měsíců, zbytek do ETF. */
export function reserveFirst(s: GameState, fun: number): Allocation {
  const { free } = s.budget;
  const c = monthlyCosts(s);
  const gap = (c.housing + c.living) * STANDARD.reserveTargetMonths - s.reserve;
  const available = free - splitFree(free, { fun, invest: 0 }).fun;
  const reserve = Math.max(0, Math.min(gap, available));
  const invest = free > 0 ? Math.floor(((available - reserve) / free) * 100) : 0;
  return { fun, invest: Math.min(invest, 100 - fun) };
}

/** Rozumné volby u událostí, které používá vyvážená strategie. */
export const SENSIBLE: Record<string, string> = {
  mobil: "zaplatit",
  pujcka: "odmitnout",
  krypto: "ignorovat",
  propad: "drzet",
  prace: "vzit",
  dane: "podat",
  ruceni: "odmitnout",
  penzijko: "ano",
  sms: "smazat",
  oprava: "rezerva",
  dovolena: "jet",
  bonus: "investovat",
};

export const balancedPlayer: Player = {
  allocate: (s) => reserveFirst(s, 15),
  choose: (s) => SENSIBLE[currentEvent(s).id],
};
