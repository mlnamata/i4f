import { kc, percent } from "../../engine/index.ts";

interface Props {
  id: string;
  label: string;
  swatch: string;
  value: number;
  amount: number;
  note: string;
  onChange: (value: number) => void;
}

export function MoneySlider({ id, label, swatch, value, amount, note, onChange }: Props) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="flex items-center gap-2 font-bold">
          <span aria-hidden className={`h-5 w-5 ${swatch}`} />
          {label}
        </label>
        <output htmlFor={id} className="tight tnum text-2xl">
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
      <p id={`${id}-note`} className="small text-muted">
        {note}
      </p>
    </div>
  );
}
