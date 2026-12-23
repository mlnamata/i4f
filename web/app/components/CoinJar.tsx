import { useEffect, useRef, useState } from "react";
import { kc, plural } from "../../../minihra/engine/format.ts";
import { REST, step, WORLD, type Coin } from "../lib/coins";
import { FREE, PAY } from "../lib/decade";

const BILLS = [
  { key: "housing", label: "Zaplatit nájem", amount: PAY.housing, from: 0 },
  { key: "living", label: "Zaplatit jídlo, dopravu a mobil", amount: PAY.living, from: PAY.housing / 1000 },
] as const;
type Bill = (typeof BILLS)[number]["key"];

const fresh = (): Coin[] => REST.map(([x, y, turn]) => ({ x, y, px: x, py: y, turn, gone: false }));

/** První výplata jako hromádka 26 tisícovek. Zaplacený účet si svoje mince vezme. */
export function CoinJar() {
  const [paid, setPaid] = useState<Bill[]>([]);
  const [round, setRound] = useState(0);
  const coins = useRef<Coin[]>(fresh());
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const svg = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function draw() {
    coins.current.forEach((c, i) => {
      nodes.current[i]?.setAttribute("transform", `translate(${c.x} ${c.y}) rotate(${c.turn})`);
    });
  }

  function run() {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 600; i++) step(coins.current);
      return draw();
    }
    let calm = 0;
    let last = 0;
    const tick = (now: number) => {
      // Fyzika běží 60× za vteřinu i na displeji se 120 Hz.
      if (now - last > 14) {
        last = now;
        calm = step(coins.current) < 0.3 ? calm + 1 : 0;
        draw();
      }
      if (calm < 20) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  function pay(bill: (typeof BILLS)[number]) {
    setPaid([...paid, bill.key]);
    for (let i = bill.from; i < bill.from + bill.amount / 1000; i++) coins.current[i].gone = true;
    run();
  }

  function reset() {
    setPaid([]);
    setRound(round + 1);
    coins.current = fresh();
  }

  function poke(e: React.PointerEvent) {
    const box = svg.current!.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * WORLD.width;
    const y = ((e.clientY - box.top) / box.height) * WORLD.height;
    let hit = false;
    for (const c of coins.current) {
      const dx = c.x - x;
      const dy = c.y - y;
      const d = Math.hypot(dx, dy);
      if (c.gone || d > WORLD.radius) continue;
      hit = true;
      c.x += (dx / (d || 1)) * 5;
      c.y -= 5;
    }
    if (hit) run();
  }

  const left = PAY.salary - BILLS.reduce((sum, b) => sum + (paid.includes(b.key) ? b.amount : 0), 0);
  const done = paid.length === BILLS.length;

  return (
    <div>
      <svg
        key={round}
        ref={svg}
        viewBox={`0 0 ${WORLD.width} ${WORLD.height}`}
        role="img"
        aria-label={`Hromádka mincí: ${plural(left / 1000, "tisícovka", "tisícovky", "tisícovek")}`}
        className="block w-full touch-pan-y overflow-visible"
        onPointerDown={poke}
        onPointerMove={poke}
      >
        {REST.map(([x, y, turn], i) => (
          <g key={i} className="coin-in" style={{ animationDelay: `${i * 34}ms` }}>
            <g
              ref={(el) => {
                nodes.current[i] = el;
              }}
              transform={`translate(${x} ${y}) rotate(${turn})`}
            >
              <circle r={44} className="fill-yellow stroke-ink" strokeWidth={4} />
              <circle r={34} className="fill-none stroke-ink" strokeWidth={2} strokeDasharray="1.5 5.6" />
              <text textAnchor="middle" y={9} className="tight tnum fill-ink text-[27px]">
                1 000
              </text>
            </g>
          </g>
        ))}
      </svg>
      <div className="on-dark flex flex-wrap items-center gap-3 bg-ink p-4 text-paper md:p-5">
        <p className="mr-auto" aria-live="polite">
          <span className="small block">{done ? "Tohle je opravdu tvoje" : "Na účtu máš"}</span>
          <span className="tight tnum text-4xl leading-none text-yellow">{kc(done ? FREE : left)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {BILLS.filter((b) => !paid.includes(b.key)).map((b) => (
            <button
              key={b.key}
              type="button"
              onClick={() => pay(b)}
              className="min-h-12 rounded-full border-2 border-paper px-4 py-2 font-bold leading-tight transition-colors duration-150 hover:bg-paper hover:text-ink"
            >
              {b.label}
            </button>
          ))}
          {done && (
            <button type="button" onClick={reset} className="link min-h-12 px-2 font-bold">
              Dát výplatu zpátky
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
