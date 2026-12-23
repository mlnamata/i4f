import { CISLA } from "../content/cisla.ts";

/** Hodnota pravidelné měsíční investice po letech. Poplatek se odečítá z ročního výnosu. */
export function invest(monthly: number, years: number, yearly: number, fee = 0): number[] {
  const m = (1 + yearly - fee) ** (1 / 12) - 1;
  const values = [0];
  let v = 0;
  for (let y = 0; y < years; y++) {
    for (let i = 0; i < 12; i++) v = (v + monthly) * (1 + m);
    values.push(v);
  }
  return values;
}

/** Co po letech koupíš za úspory, v dnešních cenách. Úrok je zdaněný srážkovou daní. */
export function realValue(amount: number, years: number, interest: number, inflation: number): number {
  return (amount * (1 + interest * (1 - CISLA.danUrok)) ** years) / (1 + inflation) ** years;
}

/** Kolik z tisícovky zůstalo po skutečné inflaci let 2021–2025. */
export function eaten(amount: number): number {
  return CISLA.inflace.reduce((v, { mira }) => v / (1 + mira / 100), amount);
}
