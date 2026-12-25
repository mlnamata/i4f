import { kc, percent } from "../../engine/index.ts";
import { OBALKY } from "../../../web/design/veci";

interface Props {
  id: keyof typeof OBALKY;
  label: string;
  value: number;
  amount: number;
  note: string;
  onChange: (value: number) => void;
}

/** Obálka roste s částkou. Nejmenší má 60 %, aby byla pořád vidět. */
export function Obalka({ id, share }: { id: keyof typeof OBALKY; share: number }) {
  return (
    <span
      aria-hidden
      className="flex h-28 items-end justify-center sm:h-[clamp(5rem,calc(60vh-22rem),14rem)]"
    >
      <img
        src={OBALKY[id]}
        alt=""
        width={300}
        height={433}
        style={{ transform: `scale(${0.55 + 0.45 * Math.sqrt(share / 100)})` }}
        className="h-full w-auto origin-bottom transition-transform duration-200"
      />
    </span>
  );
}

export function MoneySlider({ id, label, value, amount, note, onChange }: Props) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] items-end gap-4 sm:block">
      <Obalka id={id} share={value} />
      <div className="sm:mt-3">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={id} className="tight text-2xl">
            {label}
          </label>
          <output htmlFor={id} className="tight tnum whitespace-nowrap text-3xl leading-none">
            {kc(amount)}
          </output>
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={5}
          value={value}
          className="money-range"
          aria-valuetext={`${percent(value / 100)}, ${kc(amount)}`}
          aria-describedby={`${id}-note`}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <p id={`${id}-note`} className="small leading-snug sm:min-h-12">
          {note}
        </p>
      </div>
    </div>
  );
}
