import { STANDARD } from "../../../minihra/engine/params.ts";
import { SCENARIOS } from "../../../minihra/engine/scenarios.ts";

/** Volné peníze z první výplaty: plat minus spolubydlení a životní náklady. */
export const PAY = {
  salary: STANDARD.careers.prace.salary,
  housing: STANDARD.housing.spolubydleni,
  living: STANDARD.livingCost,
};
export const FREE = PAY.salary - PAY.housing - PAY.living;

/** Kam se za deset let dostane stejné dělení výplaty. Pravidla hry bez událostí, scénář trhu A. */
export function decade(funShare: number, investShare: number) {
  let reserve = 0;
  let etf = 0;
  let monthly = 0;
  for (let y = 0; y < STANDARD.years; y++) {
    monthly = (PAY.housing + PAY.living) * (1 + STANDARD.inflation) ** y;
    const income = PAY.salary * (1 + STANDARD.careers.prace.growth) ** y;
    const free = (income - monthly) * 12;
    reserve =
      (reserve + (free * (100 - funShare - investShare)) / 100) * (1 + STANDARD.savingsRate);
    etf = (etf + (free * investShare) / 100) * (1 + SCENARIOS.A[y]);
  }
  return { worth: Math.round((reserve + etf) / 1000) * 1000, reserveMonths: reserve / monthly };
}

export function verdict(funShare: number, investShare: number): string {
  const { reserveMonths } = decade(funShare, investShare);
  if ((funShare / 100) * FREE < PAY.salary * STANDARD.fun.low)
    return "Deset let bez zábavy vydrží málokdo.";
  if (reserveMonths < 3) return "Stačí rozbitý mobil a půjčuješ si.";
  if (investShare === 0) return "Úrok ze spořicího účtu ti celý sní inflace.";
  if (funShare > 60) return "Většinu výplaty přitom utratíš hned.";
  return "Tohle dělení boduje ve hře ve všech kategoriích.";
}
