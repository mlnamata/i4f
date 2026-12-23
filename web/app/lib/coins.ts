// Fyzika hromádky mincí v úvodu. Čistý výpočet bez prohlížeče, aby stejné rozložení
// vyšlo při sestavení webu i u návštěvníka.
export const WORLD = { width: 600, height: 470, radius: 46 };

export interface Coin {
  x: number;
  y: number;
  px: number;
  py: number;
  /** Otočení ve stupních */
  turn: number;
  /** Zaplacená mince propadne dnem a s ostatními se už nesráží. */
  gone: boolean;
}

const GRAVITY = 0.55;
const DRAG = 0.985;
const ITERATIONS = 6;

export function drop(count: number): Coin[] {
  return Array.from({ length: count }, (_, i) => {
    const x = 70 + ((i * 197) % 460);
    const y = -60 - i * 62;
    return { x, y, px: x, py: y, turn: ((i * 53) % 60) - 30, gone: false };
  });
}

/** Jeden snímek. Vrací největší pohyb, podle něj se pozná, že se hromádka usadila. */
export function step(coins: Coin[]): number {
  const { width, height, radius: r } = WORLD;
  for (const c of coins) {
    const vx = (c.x - c.px) * DRAG;
    const vy = (c.y - c.py) * DRAG;
    c.px = c.x;
    c.py = c.y;
    c.x += vx;
    c.y += vy + GRAVITY;
  }
  for (let k = 0; k < ITERATIONS; k++) {
    for (let i = 0; i < coins.length; i++) {
      const a = coins[i];
      if (a.gone) continue;
      for (let j = i + 1; j < coins.length; j++) {
        const b = coins[j];
        if (b.gone) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        if (d2 >= 4 * r * r) continue;
        const d = Math.sqrt(d2) || 1;
        const push = (2 * r - d) / d / 2;
        a.x -= dx * push;
        a.y -= dy * push;
        b.x += dx * push;
        b.y += dy * push;
      }
    }
    for (const c of coins) {
      if (c.gone) continue;
      if (c.x < r) c.x = r;
      if (c.x > width - r) c.x = width - r;
      if (c.y > height - r) {
        c.y = height - r;
        // Tření o dno
        c.px += (c.x - c.px) * 0.12;
      }
    }
  }
  let moved = 0;
  for (const c of coins) {
    if (c.gone && c.y > height + 200) continue;
    const dx = c.x - c.px;
    const dy = c.y - c.py;
    c.turn += (dx / r) * 40;
    moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
  }
  return moved;
}

export function settle(coins: Coin[], frames = 900): Coin[] {
  for (let i = 0; i < frames; i++) step(coins);
  for (const c of coins) {
    c.x = Math.round(c.x);
    c.y = Math.round(c.y);
    c.px = c.x;
    c.py = c.y;
    c.turn = Math.round(c.turn);
  }
  return coins;
}

/** Usazená hromádka, výsledek `settle(drop(26))`. Hlídá ji test, počítat ji v telefonu by zdržovalo. */
export const REST: readonly [x: number, y: number, turn: number][] = [
  [46, 424, -42],
  [230, 424, 5],
  [462, 424, 21],
  [138, 424, -33],
  [370, 424, -31],
  [92, 345, -43],
  [300, 365, -40],
  [554, 424, 3],
  [184, 345, -98],
  [508, 345, 66],
  [138, 265, -34],
  [416, 345, 30],
  [46, 265, -71],
  [346, 286, 12],
  [554, 265, 15],
  [254, 286, -24],
  [462, 265, -22],
  [208, 206, -21],
  [392, 206, 21],
  [46, 173, -59],
  [300, 206, -16],
  [508, 185, -13],
  [254, 126, -13],
  [438, 126, -31],
  [135, 150, -73],
  [346, 126, -68],
];
