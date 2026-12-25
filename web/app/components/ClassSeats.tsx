import { CLASS_SIZE, STATS } from "../content/stats";

/** Podíly z průzkumů jako třída o dvaceti lavicích. */
export function ClassSeats() {
  return (
    <ul className="grid gap-10 md:grid-cols-3">
      {STATS.map((s) => (
        <li key={s.seats}>
          <div aria-hidden className="grid grid-cols-10 gap-1.5 md:max-w-80 md:grid-cols-5 md:gap-2">
            {Array.from({ length: CLASS_SIZE }, (_, i) => (
              <span key={i} className="flex flex-col items-center">
                <span
                  className={`block aspect-square w-[46%] rounded-full ${i < s.seats ? "bg-brand" : "bg-border"}`}
                />
                <span
                  className={`mt-0.5 block h-2.5 w-full rounded-sm md:h-3.5 ${i < s.seats ? "bg-brand" : "bg-border"}`}
                />
              </span>
            ))}
          </div>
          <p className="mt-6 text-lg leading-snug">
            <strong className="tight mb-1.5 block text-3xl leading-none">{s.seats} z dvaceti</strong> {s.text}
          </p>
          <a href={s.url} className="link small mt-2 inline-block decoration-1">
            {s.source}
          </a>
        </li>
      ))}
    </ul>
  );
}
