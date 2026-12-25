import { CLASS_SIZE, STATS } from "../content/stats";

/** Podíly z průzkumů jako třída o dvaceti lavicích. */
export function ClassSeats() {
  return (
    <ul className="grid gap-12 md:grid-cols-3">
      {STATS.map((s) => (
        <li key={s.seats}>
          <div aria-hidden className="grid grid-cols-10 gap-1.5 md:grid-cols-5 md:gap-3">
            {Array.from({ length: CLASS_SIZE }, (_, i) => (
              <span key={i} className="flex flex-col items-center">
                <span
                  className={`block aspect-square w-[46%] rounded-full ${i < s.seats ? "bg-brand" : "bg-paper"}`}
                />
                <span
                  className={`mt-0.5 block h-2.5 w-full rounded-sm md:h-3.5 ${i < s.seats ? "bg-brand" : "bg-paper"}`}
                />
              </span>
            ))}
          </div>
          <p className="mt-6 text-xl leading-snug">
            <strong className="huge mb-3 block text-6xl uppercase">{s.seats} z dvaceti</strong> {s.text}
          </p>
          <a href={s.url} className="link small mt-2 inline-block decoration-1">
            {s.source}
          </a>
        </li>
      ))}
    </ul>
  );
}
