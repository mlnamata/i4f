// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
// Všechny konstanty hry na jednom místě. Zdroj pravidel: minihra/01-game-design.md.
// Při změně uprav i dokument a spusť `npm run simulace -w minihra`.

export const GAME_VERSION = "1.0.0";

export type Career = "prace" | "vs";
export type Housing = "rodice" | "spolubydleni" | "najem";

export const STANDARD = {
  years: 10,
  startAge: 18,
  inflation: 0.03,
  savingsRate: 0.03,
  pensionRate: 0.03,
  debtRate: 0.25,
  loanRate: 0.6,
  livingCost: 8_000,
  housing: { rodice: 3_000, spolubydleni: 9_000, najem: 15_000 } satisfies Record<Housing, number>,
  careers: {
    prace: { salary: 26_000, growth: 0.04, studyYears: 0, studySalary: 0 },
    vs: { salary: 36_000, growth: 0.05, studyYears: 3, studySalary: 12_000 },
  } satisfies Record<Career, { salary: number; growth: number; studyYears: number; studySalary: number }>,
  reserveTargetMonths: 6,
  startHappiness: 60,
  /** Zaměstnavatel přidá stejnou částku. */
  pensionYearly: 12_000,
  /** Podíl zábavy na ročním příjmu → změna spokojenosti. */
  fun: { high: 0.15, low: 0.05, highDelta: 6, midDelta: 2, lowDelta: -8 },
  shortfallHappiness: -5,
  projectionYears: 30,
} as const;

export const JUNIOR = {
  months: 12,
  allowance: 1_000,
  summerJob: 3_000,
  goal: 12_000,
  extraReserve: 2_000,
  savingsRate: 0.03,
  startHappiness: 60,
  fun: { high: 0.2, low: 0.05, highDelta: 3, midDelta: 0, lowDelta: -5 },
  shortfallHappiness: -5,
  parentDebtLimit: 1_000,
} as const;

/** Školní rok: začíná se v září, brigáda je v červenci a srpnu. */
export const JUNIOR_MONTHS = [
  "Září",
  "Říjen",
  "Listopad",
  "Prosinec",
  "Leden",
  "Únor",
  "Březen",
  "Duben",
  "Květen",
  "Červen",
  "Červenec",
  "Srpen",
] as const;
