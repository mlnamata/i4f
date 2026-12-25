import { useState } from "react";
import { kc } from "../../engine/index.ts";

const W = 400;
const H = 220;
const PAD = { top: 16, right: 8, bottom: 28, left: 8 };

/** Jmění po letech proti vyvážené strategii. Hodnoty jsou i v tabulce pod grafem. */
export function WealthChart({ mine, balanced }: { mine: number[]; balanced: number[] }) {
  const [active, setActive] = useState<number | null>(null);
  const min = Math.min(0, ...mine, ...balanced);
  const max = Math.max(1, ...mine, ...balanced);
  const x = (i: number) => PAD.left + (i / (mine.length - 1)) * (W - PAD.left - PAD.right);
  const y = (v: number) => PAD.top + ((max - v) / (max - min)) * (H - PAD.top - PAD.bottom);
  const path = (values: number[]) =>
    values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");

  function track(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const ratio = (((e.clientX - box.left) / box.width) * W - PAD.left) / (W - PAD.left - PAD.right);
    setActive(Math.max(0, Math.min(mine.length - 1, Math.round(ratio * (mine.length - 1)))));
  }

  const shown = active ?? mine.length - 1;
  return (
    <figure>
      <figcaption className="space-y-1">
        <span className="tnum block small">Na konci {shown + 1}. roku</span>
        <Key label="Ty" value={mine[shown]} dashed={false} />
        <Key
          label="Vyváženě: nejdřív rezerva na 6 měsíců, zbytek pravidelně investovat"
          value={balanced[shown]}
          dashed
        />
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full touch-pan-y"
        aria-hidden
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={() => setActive(null)}
      >
        <line x1={PAD.left} x2={W - PAD.right} y1={y(0)} y2={y(0)} className="stroke-ink" strokeWidth={2} />
        {active !== null && (
          <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={H - PAD.bottom} className="stroke-muted" />
        )}
        <path d={path(balanced)} className="fill-none stroke-ink" strokeWidth={3} strokeDasharray="7 6" />
        <path d={path(mine)} className="fill-none stroke-brandtext" strokeWidth={6} strokeLinejoin="round" />
        <circle
          cx={x(shown)}
          cy={y(balanced[shown])}
          r={5}
          className="fill-ink stroke-paper"
          strokeWidth={2}
        />
        <circle
          cx={x(shown)}
          cy={y(mine[shown])}
          r={6}
          className="fill-brandtext stroke-paper"
          strokeWidth={2}
        />
        <text x={PAD.left} y={H - 6} className="fill-ink text-[14px] font-bold">
          1. rok
        </text>
        <text x={W - PAD.right} y={H - 6} textAnchor="end" className="fill-ink text-[14px] font-bold">
          10. rok
        </text>
      </svg>
      <details>
        <summary className="flex min-h-11 cursor-pointer items-center small link">
          Zobrazit čísla v tabulce
        </summary>
        <table className="tnum w-full text-left small">
          <thead>
            <tr className="border-b-2 border-ink">
              <th className="py-2 font-medium">Rok</th>
              <th className="py-2 text-right font-medium">Ty</th>
              <th className="py-2 text-right font-medium">Vyváženě</th>
            </tr>
          </thead>
          <tbody>
            {mine.map((v, i) => (
              <tr key={i} className="border-b-2 border-ink">
                <td className="py-2">{i + 1}.</td>
                <td className="py-2 text-right">{kc(v)}</td>
                <td className="py-2 text-right">{kc(balanced[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

function Key({ label, value, dashed }: { label: string; value: number; dashed: boolean }) {
  return (
    <span className="flex items-baseline gap-3">
      <span
        aria-hidden
        className={`w-6 shrink-0 self-center border-t-4 ${dashed ? "border-dashed border-ink" : "border-brandtext"}`}
      />
      <span className="flex-1 small">{label}</span>
      <strong className="tnum whitespace-nowrap">{kc(value)}</strong>
    </span>
  );
}
