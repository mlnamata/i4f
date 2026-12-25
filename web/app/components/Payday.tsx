import { kc } from "../../../minihra/engine/format.ts";
import { FREE, PAY } from "../lib/decade";

const ROWS = [
  ["Čistá výplata", PAY.salary],
  ["Nájem", -PAY.housing],
  ["Jídlo, doprava a mobil", -PAY.living],
] as const;

/** První výplata jako výpis z účtu. Částky jsou stejné jako ve hře. */
export function Payday() {
  return (
    <dl className="bars tnum rounded-xl border border-border bg-paper px-5 py-2 text-ink sm:px-6">
      {ROWS.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6 py-3">
          <dt>{label}</dt>
          <dd className="whitespace-nowrap font-semibold">
            {value > 0 ? "+" : "−"}
            {kc(Math.abs(value))}
          </dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-6 py-3.5">
        <dt className="font-semibold">Zbývá ti</dt>
        <dd className="tight whitespace-nowrap text-3xl leading-none text-brandtext">{kc(FREE)}</dd>
      </div>
    </dl>
  );
}
