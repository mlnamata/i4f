// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { STANDARD, type Career, type Housing } from "./params.ts";
import type { ScenarioId } from "./scenarios.ts";
import type { EventId } from "./events.ts";

export interface StandardSetup {
  seed: number;
  career: Career;
  housing: Housing;
}

/** Podíly volných peněz v %, zbytek do 100 jde do rezervy. */
export interface Allocation {
  fun: number;
  invest: number;
}

export interface YearDecision extends Allocation {
  choice: string;
}

export interface Budget {
  income: number;
  housing: number;
  living: number;
  /** Splátky dluhů, které se strhly automaticky. */
  payments: number;
  /** Vlastní příspěvek na penzijko. */
  pension: number;
  /** Kolik chybělo na běžné výdaje. */
  shortfall: number;
  /** Co zbývá k rozdělení. */
  free: number;
}

export interface GameState {
  setup: StandardSetup;
  scenario: ScenarioId;
  events: EventId[];
  /** 0–9 = rozehraný rok, 10 = konec hry */
  year: number;
  phase: "allocate" | "event" | "summary" | "done";
  incomeFactor: number;
  /** Příplatek k nájmu v cenách 1. roku, dál roste s inflací. */
  extraHousing: number;
  reserve: number;
  etf: number;
  pension: number;
  hasPension: boolean;
  /** Dluh z nouze (25 % ročně) */
  debt: number;
  /** Půjčka bez dokladů (RPSN 60 %) */
  loan: number;
  /** Splátky, které se strhnou příští rok, bez dalšího úroku */
  installments: number;
  happiness: number;
  /** Trh se letos už pohnul (událost Propad trhu). */
  marketMoved: boolean;
  budget: Budget;
  /** Jmění na konci každého roku */
  history: number[];
}

export const inflationAt = (year: number) => (1 + STANDARD.inflation) ** year;

export function monthlyIncome(career: Career, year: number): number {
  const c = STANDARD.careers[career];
  return year < c.studyYears ? c.studySalary : c.salary * (1 + c.growth) ** (year - c.studyYears);
}

export function monthlyCosts(s: GameState, year = s.year) {
  const infl = inflationAt(year);
  return {
    housing: (STANDARD.housing[s.setup.housing] + s.extraHousing) * infl,
    living: STANDARD.livingCost * infl,
  };
}

export const totalDebt = (s: GameState) => s.debt + s.loan + s.installments;
export const netWorth = (s: GameState) => s.reserve + s.etf + s.pension - totalDebt(s);
export const clampHappiness = (h: number) => Math.max(0, Math.min(100, h));

/** Zaplatí částku z rezervy. Co chybí, jde do dluhu z nouze a kazí náladu. */
export function pay(s: GameState, amount: number): GameState {
  const fromReserve = Math.min(s.reserve, amount);
  const missing = amount - fromReserve;
  return {
    ...s,
    reserve: s.reserve - fromReserve,
    debt: s.debt + missing,
    happiness: missing > 0 ? clampHappiness(s.happiness + STANDARD.shortfallHappiness) : s.happiness,
  };
}
