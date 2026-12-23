export interface Option<T extends string> {
  value: T;
  label: string;
  detail: string;
}

interface Props<T extends string> {
  legend: string;
  name: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function OptionGroup<T extends string>({ legend, name, options, value, onChange }: Props<T>) {
  return (
    <fieldset>
      <legend className="tight text-3xl uppercase leading-none">{legend}</legend>
      <div className="mt-4 space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-14 cursor-pointer items-center gap-4 rounded-lg border-2 bg-paper border-ink px-4 py-3 has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="h-5 w-5 shrink-0 accent-yellow"
            />
            <span>
              <span className="block font-bold">{o.label}</span>
              <span className="small block">{o.detail}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
