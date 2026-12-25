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
      <legend className="tight text-2xl leading-tight">{legend}</legend>
      <div className="mt-4 space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-14 cursor-pointer items-center gap-4 rounded-lg border bg-paper border-muted px-4 py-3 has-[:checked]:border-brandtext has-[:checked]:bg-mist has-[:checked]:ring-1 has-[:checked]:ring-inset has-[:checked]:ring-green has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="h-5 w-5 shrink-0 accent-brandtext"
            />
            <span>
              <span className="block font-semibold">{o.label}</span>
              <span className="small block">{o.detail}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
