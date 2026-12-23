import { CISLA } from "../content/cisla.ts";

// Násobení desetinných čísel dává třeba 1440.0000000000002, proto se před zaokrouhlením nahoru ořízne.
const up = (v: number) => Math.ceil(Math.round(v * 100) / 100);

export interface Pay {
  gross: number;
  social: number;
  health: number;
  /** Daň před slevami */
  taxBase: number;
  credit: number;
  tax: number;
  net: number;
}

interface Options {
  /** Podepsané prohlášení poplatníka */
  signed: boolean;
  student?: boolean;
  insured?: boolean;
}

/** Čistá mzda za měsíc. Počítá do hranice pro 23% daň, která je pro první práci daleko. */
export function netPay(gross: number, { signed, student = false, insured = true }: Options): Pay {
  const social = insured ? up(gross * CISLA.socialni) : 0;
  // Zdravotní pojištění je 13,5 % zaokrouhlené nahoru, zaměstnanec platí třetinu.
  const health = insured ? up(up(gross * 0.135) / 3) : 0;
  const taxBase = Math.round((up(gross / 100) * 100 * CISLA.dan * 100) / 100);
  const credit = signed ? CISLA.slevaPoplatnik + (student ? CISLA.slevaStudent : 0) : 0;
  const tax = Math.max(0, taxBase - credit);
  return { gross, social, health, taxBase, credit, tax, net: gross - social - health - tax };
}

/** Kolik za zaměstnance zaplatí firma celkem. */
export function employerCost(gross: number): number {
  return gross + up(gross * CISLA.socialniFirma) + up(gross * 0.135) - up(up(gross * 0.135) / 3);
}

export type Agreement = "dpp" | "dpc";

export function agreementPay(kind: Agreement, gross: number, signed: boolean, student = true): Pay {
  const limit = kind === "dpp" ? CISLA.limitDpp : CISLA.limitDpc;
  return netPay(gross, { signed, student, insured: gross >= limit });
}
