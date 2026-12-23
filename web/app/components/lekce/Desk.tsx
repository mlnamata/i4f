import { Link } from "react-router";
import { plural } from "../../../../minihra/engine/format.ts";
import { LEKCE } from "../../content/lekce";
import { useProgress } from "../../lib/progress";
import { Cover } from "./Cover";

/** Místo na stole: šířka ve dvanácti sloupcích, posun dolů a natočení. */
const PLACE = [
  "lg:col-span-4 [--tilt:-1.5deg]",
  "lg:col-span-4 lg:mt-14 [--tilt:1.2deg]",
  "lg:col-span-4 [--tilt:-0.8deg]",
  "lg:col-span-3 [--tilt:2deg]",
  "lg:col-span-3 lg:mt-12 [--tilt:-1.6deg]",
  "lg:col-span-3 [--tilt:1deg]",
  "lg:col-span-3 lg:mt-10 [--tilt:-2deg]",
];

/** Sedm lekcí jako doklady rozložené na stole. S `row` se na mobilu listují do strany. */
export function Desk({ row = false }: { row?: boolean }) {
  const { done } = useProgress();
  return (
    <div>
      {done.length > 0 && (
        <p className="lead mb-10">
          Máš {plural(done.length, "lekci", "lekce", "lekcí")} ze {LEKCE.length}.
          {done.length === LEKCE.length && " Teď už jen hru."}
        </p>
      )}
      <ol
        className={`gap-x-10 gap-y-14 sm:grid sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-16 ${
          row
            ? "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:gap-x-6 max-sm:overflow-x-auto max-sm:px-4 max-sm:py-4 max-sm:[scroll-padding:1rem]"
            : "grid"
        }`}
      >
        {LEKCE.map((l, i) => (
          <li
            key={l.slug}
            className={`${row ? "max-sm:w-[17rem] max-sm:shrink-0 max-sm:snap-start" : ""} ${PLACE[i]}`}
          >
            <Link to={`/nauc-se/${l.slug}`} className="group block">
              <span className="sheet relative block">
                <span aria-hidden className="block">
                  <Cover slug={l.slug} />
                </span>
                {done.includes(l.slug) && (
                  <span className="stamp absolute -bottom-3 right-3 bg-paper text-2xl text-green">
                    Hotovo
                  </span>
                )}
              </span>
              <span className="mt-6 block">
                <span className="h3 tight block uppercase decoration-4 underline-offset-4 group-hover:underline">
                  {l.title}
                </span>
                <span className="mt-1.5 block text-lg leading-snug">{l.question}</span>
                <span className="small mt-1 block text-muted">
                  {plural(l.minutes, "minuta", "minuty", "minut")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
