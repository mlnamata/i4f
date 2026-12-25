import { Link } from "react-router";
import { plural } from "../../../../minihra/engine/format.ts";
import { plocha } from "../../../design/veci";
import { LEKCE } from "../../content/lekce";
import { LEKCE_VEC } from "../../lib/obrazky";
import { useProgress } from "../../lib/progress";
import { Obrazek } from "../Obrazek";
import { PlayLink } from "../PlayLink";

const tile = "group relative flex h-full flex-col overflow-hidden";
const picture = "block aspect-[3/2] overflow-hidden";
const zoom = "dole transition-transform duration-300 group-hover:scale-105";
const SIZES = "(min-width: 1024px) 25vw, 50vw";

/** Zeď ze sedmi lekcí a hry. Políčka na sebe navazují přes celou šířku stránky. */
export function Desk() {
  const { done } = useProgress();
  return (
    <div>
      {done.length > 0 && (
        <p className="wrap lead pb-8">
          Máš {plural(done.length, "lekci", "lekce", "lekcí")} ze {LEKCE.length}.
          {done.length === LEKCE.length && " Teď už jen hru."}
        </p>
      )}
      <ol className="grid grid-cols-2 lg:grid-cols-4">
        {LEKCE.map((l) => (
          <li key={l.slug}>
            <Link to={`/nauc-se/${l.slug}`} className={`${tile} ${plocha(LEKCE_VEC[l.slug])}`}>
              <span className={picture}>
                <Obrazek vec={LEKCE_VEC[l.slug]} sizes={SIZES} className={zoom} />
              </span>
              <span className="flex grow flex-col px-4 pb-6 pt-1 md:px-7 md:pb-8">
                <span className="huge block text-[clamp(1.35rem,7vw,1.75rem)] uppercase sm:text-[2.75rem] !leading-[0.95]">
                  {l.title}
                </span>
                <span className="mt-2 block leading-snug sm:text-lg">{l.question}</span>
                <span className="mt-auto flex min-h-11 flex-wrap items-end justify-between gap-2 pt-3 font-bold">
                  {plural(l.minutes, "minuta", "minuty", "minut")}
                  {done.includes(l.slug) && <span className="stamp">Hotovo</span>}
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li>
          <PlayLink className={`${tile} ${plocha("auto")}`}>
            <span className={picture}>
              <Obrazek vec="auto" sizes={SIZES} className={zoom} />
            </span>
            <span className="flex grow flex-col px-4 pb-6 pt-1 md:px-7 md:pb-8">
              <span className="huge block text-[clamp(1.35rem,7vw,1.75rem)] uppercase sm:text-[2.75rem] !leading-[0.95]">
                Prvních 10 let
              </span>
              <span className="mt-2 block leading-snug sm:text-lg">
                Hra, ve které použiješ všech sedm lekcí najednou.
              </span>
              <span className="mt-auto flex min-h-11 items-end pt-3 font-bold">asi čtvrt hodiny</span>
            </span>
          </PlayLink>
        </li>
      </ol>
    </div>
  );
}
