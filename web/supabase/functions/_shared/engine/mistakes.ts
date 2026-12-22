// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { allocateMonth, applyJuniorEvent, endOfMonth, newJuniorGame, type JuniorLog } from "./junior.ts";
import type { StandardLog } from "./replay.ts";
import { applyAllocation, applyEvent, currentEvent, endOfYear, newGame } from "./step.ts";

export interface Mistake {
  event: string;
  choice: string;
}

/** Volby u událostí, které hráče stály peníze. Učitel z nich vidí, o čem se třídou mluvit. */
export function mistakes(log: StandardLog | JuniorLog): Mistake[] {
  const out: Mistake[] = [];
  if (log.mode === "junior") {
    let s = newJuniorGame({ seed: log.seed, place: log.place, goal: log.goal });
    for (const m of log.months) {
      s = allocateMonth(s, m.fun);
      const event = s.events[s.month];
      if (event) {
        const choice = m.choice ?? "";
        const outcome = applyJuniorEvent(s, choice);
        if (outcome.tone === "bad") out.push({ event, choice });
        s = outcome.state;
      }
      s = endOfMonth(s);
    }
    return out;
  }
  let s = newGame({ seed: log.seed, career: log.career, housing: log.housing });
  for (const y of log.years) {
    s = applyAllocation(s, y);
    const event = currentEvent(s).id;
    const outcome = applyEvent(s, y.choice);
    if (outcome.tone === "bad") out.push({ event, choice: y.choice });
    s = endOfYear(outcome.state);
  }
  return out;
}
