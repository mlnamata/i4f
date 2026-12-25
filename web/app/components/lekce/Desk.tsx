import { Link } from "react-router";
import { plural } from "../../../../minihra/engine/format.ts";
import { LEKCE } from "../../content/lekce";
import { useProgress } from "../../lib/progress";
import { PlayLink } from "../PlayLink";
import { Cover } from "./Cover";

/** Sedm lekcí, každá se svým dokladem, a na konci hra. S `row` se na mobilu listují do strany. */
export function Desk({ row = false }: { row?: boolean }) {
  const { done } = useProgress();
  const item = row ? "max-sm:w-[17rem] max-sm:shrink-0 max-sm:snap-start" : "";
  return (
    <div>
      {done.length > 0 && (
        <p className="lead mb-8">
          Máš {plural(done.length, "lekci", "lekce", "lekcí")} ze {LEKCE.length}.
          {done.length === LEKCE.length && " Teď už jen hru."}
        </p>
      )}
      <ol
        className={`gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4 ${
          row
            ? "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-3 max-sm:[scroll-padding:1rem]"
            : "grid"
        }`}
      >
        {LEKCE.map((l) => (
          <li key={l.slug} className={item}>
            <Link
              to={`/nauc-se/${l.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-paper transition-colors duration-150 hover:border-brandtext"
            >
              <span aria-hidden className="relative block h-[17rem] overflow-hidden bg-border/40 px-6 pt-6">
                <Cover slug={l.slug} />
              </span>
              <span className="flex grow flex-col border-t border-border p-5">
                <span className="h3 tight block underline-offset-4 group-hover:underline">{l.title}</span>
                <span className="mt-1.5 block leading-snug text-muted">{l.question}</span>
                <span className="small mt-auto flex min-h-8 items-end justify-between gap-3 pt-3">
                  {plural(l.minutes, "minuta", "minuty", "minut")}
                  {done.includes(l.slug) && <span className="stamp text-reserve">Hotovo</span>}
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li className={item}>
          <PlayLink className="on-brand group flex h-full min-h-56 flex-col justify-between rounded-xl bg-brand p-6 text-onbrand">
            <span>
              <span className="h3 tight block underline-offset-4 group-hover:underline">
                Hra Prvních 10 let
              </span>
              <span className="mt-1.5 block leading-snug">
                Všech sedm lekcí najednou. Každý rok rozdělíš výplatu a pak se něco stane.
              </span>
            </span>
            <span className="btn btn-main mt-8 self-start">Zahrát si hru</span>
          </PlayLink>
        </li>
      </ol>
    </div>
  );
}
