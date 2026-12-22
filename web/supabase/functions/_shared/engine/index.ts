// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { replayJunior, type JuniorLog } from "./junior.ts";
import { replayStandard, type StandardLog } from "./replay.ts";
import type { GameResult } from "./score.ts";

export * from "./params.ts";
export * from "./format.ts";
export * from "./scenarios.ts";
export * from "./rng.ts";
export * from "./state.ts";
export * from "./draw.ts";
export * from "./events.ts";
export * from "./step.ts";
export * from "./score.ts";
export * from "./replay.ts";
export * from "./insights.ts";
export * from "./junior.ts";
export * from "./mistakes.ts";

export type GameLog = StandardLog | JuniorLog;

/** Jediný vstup pro server: z rozhodnutí spočítá výsledek, neplatný log vyhodí chybu. */
export function replay(log: GameLog): GameResult {
  if (log.mode === "standard") return replayStandard(log).result;
  if (log.mode === "junior") return replayJunior(log).result;
  throw new Error("Neznámý režim hry.");
}
