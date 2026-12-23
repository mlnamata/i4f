// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import type { EventId } from "./events.ts";
import { STANDARD } from "./params.ts";
import { averageReturn } from "./scenarios.ts";
import { currentEvent, splitFree } from "./step.ts";
import { autoPlay, balancedPlayer, replayStandard, type Player, type StandardLog } from "./replay.ts";
import { inflationAt, monthlyCosts, monthlyIncome, netWorth, totalDebt, type GameState } from "./state.ts";

export interface Insight {
  /** Rok hry 1–10, null = rozhodnutí za celou hru */
  year: number | null;
  /** Událost, které se rozhodnutí týká, null = rozdělování výplaty */
  event: EventId | null;
  title: string;
  chosen: string;
  alternative: string;
  /** Rozdíl jmění na konci hry proti alternativě v Kč */
  impact: number;
}

/** Přehraje log, u jednoho roku ale zvolí něco jiného. Zbytek rozhodnutí zůstane. */
function replayWith(log: StandardLog, change: Partial<Player>): number {
  const base: Player = {
    allocate: (s) => log.years[s.year],
    choose: (s) => log.years[s.year].choice,
  };
  return netWorth(autoPlay(log, { ...base, ...change }).state);
}

/**
 * Největší rozhodnutí hry. Každou volbu porovná s tou alternativou, která by
 * jmění na konci změnila nejvíc.
 */
export function biggestDecisions(log: StandardLog, count = 3): Insight[] {
  const actual = netWorth(replayStandard(log).state);
  const out: Insight[] = [];

  autoPlay(log, {
    allocate: (s) => log.years[s.year],
    choose: (s) => {
      const event = currentEvent(s);
      const chosen = event.choices.find((c) => c.id === log.years[s.year].choice)!;
      let best: Insight | null = null;
      for (const alt of event.choices) {
        if (alt.id === chosen.id || alt.blocked?.(s)) continue;
        const year = s.year;
        const other = replayWith(log, {
          choose: (t) => (t.year === year ? alt.id : log.years[t.year].choice),
        });
        const impact = actual - other;
        if (!best || Math.abs(impact) > Math.abs(best.impact))
          best = {
            year: year + 1,
            event: event.id,
            title: event.title,
            chosen: chosen.label,
            alternative: alt.label,
            impact,
          };
      }
      if (best) out.push(best);
      return chosen.id;
    },
  });

  if (log.years.some((y) => y.invest > 0)) {
    const saved = replayWith(log, {
      allocate: (s) => ({ fun: log.years[s.year].fun, invest: 0 }),
    });
    out.push({
      year: null,
      event: null,
      title: "Pravidelné investování",
      chosen: "Část volných peněz do ETF",
      alternative: "Všechno na spořicí účet",
      impact: actual - saved,
    });
  }

  return out
    .filter((i) => i.impact !== 0)
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, count);
}

/** Vyvážená strategie se stejnou kariérou, bydlením, trhem i událostmi. */
export function balancedHistory(log: StandardLog): number[] {
  return autoPlay(log, balancedPlayer).state.history;
}

/**
 * Jmění 30 let po startu v dnešních cenách. Bez dalších událostí, stejný průměrný
 * způsob dělení peněz jako ve hře, ETF roste průměrným tempem scénáře.
 */
export function projection(end: GameState, log: StandardLog): number {
  const mean = (key: "fun" | "invest") => log.years.reduce((sum, y) => sum + y[key], 0) / log.years.length;
  const share = { fun: mean("fun"), invest: mean("invest") };
  const etfRate = averageReturn(end.scenario);
  let { reserve, etf, pension } = end;
  let debt = totalDebt(end);
  for (let year = STANDARD.years; year < STANDARD.projectionYears; year++) {
    const costs = monthlyCosts(end, year);
    const income = monthlyIncome(end.setup.career, year) * end.incomeFactor;
    let free = (income - costs.housing - costs.living) * 12;
    if (free < 0) {
      debt -= free;
      free = 0;
    }
    const paid = Math.min(debt, free);
    debt -= paid;
    free -= paid;
    if (end.hasPension && free >= STANDARD.pensionYearly) {
      free -= STANDARD.pensionYearly;
      pension += STANDARD.pensionYearly * 2;
    }
    const split = splitFree(free, share);
    reserve = (reserve + split.reserve) * (1 + STANDARD.savingsRate);
    etf = (etf + split.invest) * (1 + etfRate);
    pension *= 1 + STANDARD.pensionRate;
    debt *= 1 + STANDARD.debtRate;
  }
  return Math.round((reserve + etf + pension - debt) / inflationAt(STANDARD.projectionYears));
}
