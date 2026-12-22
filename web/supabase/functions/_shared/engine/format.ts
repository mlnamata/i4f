// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
const NBSP = "\u00a0";

/** 26000 → „26 000 Kč“ (pevné mezery, stejné ve všech prostředích). */
export function kc(value: number): string {
  const n = Math.round(value);
  const digits = Math.abs(n)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, NBSP);
  return `${n < 0 ? "−" : ""}${digits}${NBSP}Kč`;
}

/** −0.14 → „−14 %“ */
export function percent(value: number, sign = false): string {
  const n = Math.round(value * 1000) / 10;
  const text = Math.abs(n).toString().replace(".", ",");
  return `${n < 0 ? "−" : sign && n > 0 ? "+" : ""}${text}${NBSP}%`;
}

/** Počet s českým tvarem: 1 rok, 2 roky, 5 let. */
export function plural(n: number, one: string, few: string, many: string): string {
  const word = n === 1 ? one : n >= 2 && n <= 4 ? few : many;
  return `${n}${NBSP}${word}`;
}
