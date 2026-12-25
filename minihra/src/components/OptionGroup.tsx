import { plocha, type Vec } from "../../../web/design/veci";
import { Obrazek } from "./Obrazek";

export interface Option<T extends string> {
  value: T;
  label: string;
  detail: string;
  vec: Vec;
}

interface Props<T extends string> {
  legend: string;
  name: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Volba z obrázků. Vybraný má silný rám a zaškrtnutý přepínač. */
export function OptionGroup<T extends string>({ legend, name, options, value, onChange }: Props<T>) {
  return (
    <fieldset>
      <legend className="tight text-3xl leading-tight">{legend}</legend>
      <div className={`mt-3 grid gap-3 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className={`group relative grid cursor-pointer overflow-hidden rounded-lg outline-offset-2 outline-ink transition-[box-shadow] duration-150 max-sm:grid-cols-[9.5rem_1fr] has-[:checked]:shadow-[0_0_0_4px_theme(colors.paper),0_0_0_9px_theme(colors.ink)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[12px] ${plocha(o.vec)}`}
          >
            <span className="block overflow-hidden max-sm:min-h-32 sm:aspect-[3/2]">
              <Obrazek
                vec={o.vec}
                sizes="(min-width: 640px) 33vw, 10rem"
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="flex items-start gap-3 p-4 sm:pt-1">
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={o.value === value}
                onChange={() => onChange(o.value)}
                className="mt-1 h-6 w-6 shrink-0 appearance-none rounded-full border-[3px] border-current outline-none checked:border-[8px]"
              />
              <span>
                <span className="tight block text-2xl leading-tight sm:text-3xl">{o.label}</span>
                <span className="mt-1 block leading-snug">{o.detail}</span>
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
