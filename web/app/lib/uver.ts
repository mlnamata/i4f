/** Měsíční splátka úvěru s roční sazbou `rate` (RPSN bez dalších poplatků). */
export function payment(amount: number, rate: number, months: number): number {
  const m = (1 + rate) ** (1 / 12) - 1;
  return m === 0 ? amount / months : (amount * m) / (1 - (1 + m) ** -months);
}

/** RPSN půjčky, která se vrací najednou. */
export function rpsn(amount: number, fee: number, days: number): number {
  return ((amount + fee) / amount) ** (365 / days) - 1;
}
