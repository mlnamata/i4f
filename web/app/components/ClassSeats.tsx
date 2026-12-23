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
                  className={`block aspect-square w-[46%] rounded-full border-2 border-ink ${i < s.seats ? "bg-ink" : "bg-paper"}`}
                />
                <span
                  className={`-mt-1 block h-3 w-full border-2 border-ink md:h-5 ${i < s.seats ? "bg-yellow" : "bg-paper"}`}
                />
              </span>
            ))}
          </div>
          <p className="mt-5 text-xl leading-snug">
            <strong className="tight block text-4xl uppercase leading-none">{s.seats} z dvaceti</strong>{" "}
            {s.text}
          </p>
          <a href={s.url} className="link small mt-2 inline-block decoration-1">
            {s.source}
          </a>
        </li>
      ))}
    </ul>
  );
}
