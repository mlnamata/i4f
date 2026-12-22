export interface Shares {
  fun: number;
  reserve: number;
  invest: number;
}

/** Odkud se peníze berou (a kam se vracejí), když hráč pohne jedním posuvníkem. */
const PARTNERS: Record<keyof Shares, [keyof Shares, keyof Shares]> = {
  fun: ["reserve", "invest"],
  reserve: ["invest", "fun"],
  invest: ["reserve", "fun"],
};

/** Posune jeden podíl a zbylé dva dorovná, aby součet zůstal 100 %. */
export function shift(shares: Shares, key: keyof Shares, value: number): Shares {
  const next = { ...shares, [key]: value };
  const [first, second] = PARTNERS[key];
  const rest = 100 - value - next[second];
  next[first] = Math.max(0, rest);
  if (rest < 0) next[second] += rest;
  return next;
}
