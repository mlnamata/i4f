// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { STANDARD } from "./params.ts";
import { monthlyCosts, monthlyIncome, netWorth, totalDebt, type GameState } from "./state.ts";

export interface ScorePart {
  key: string;
  label: string;
  points: number;
  max: number;
}

export interface GameResult {
  score: number;
  rating: string;
  parts: ScorePart[];
  netWorth: number;
  reserveMonths: number;
  debt: number;
  happiness: number;
}

export function rating(score: number): string {
  if (score >= 85) return "Finanční ninja";
  if (score >= 70) return "Na dobré cestě";
  if (score >= 50) return "Ještě to chce trénink";
  return "Restart doporučen";
}

/** Skóre Finanční zdraví 0–100 na konci hry. */
export function scoreStandard(s: GameState): GameResult {
  const lastYear = STANDARD.years - 1;
  const costs = monthlyCosts(s, lastYear);
  const monthly = costs.housing + costs.living;
  const income = monthlyIncome(s.setup.career, lastYear) * s.incomeFactor * 12;
  const target = STANDARD.reserveTargetMonths;
  const worth = netWorth(s);
  const debt = totalDebt(s);
  const months = s.reserve / monthly;
  const surplus = worth - monthly * target;

  const parts: ScorePart[] = [
    { key: "rezerva", label: "Rezerva", max: 25, points: (Math.min(months, target) / target) * 25 },
    {
      key: "investice",
      label: "Investice",
      max: 20,
      points: surplus > 0 ? Math.min((s.etf + s.pension) / surplus, 1) * 20 : 0,
    },
    {
      key: "jmeni",
      label: "Jmění",
      max: 15,
      points: Math.max(0, Math.min(worth / (3 * income), 1)) * 15,
    },
    { key: "dluhy", label: "Bez dluhů", max: 20, points: (1 - Math.min(debt / income, 1)) * 20 },
    { key: "spokojenost", label: "Spokojenost", max: 20, points: (s.happiness / 100) * 20 },
  ];
  const score = Math.round(parts.reduce((sum, p) => sum + p.points, 0));
  return {
    score,
    rating: rating(score),
    parts,
    netWorth: worth,
    reserveMonths: Math.round(months * 10) / 10,
    debt,
    happiness: s.happiness,
  };
}
