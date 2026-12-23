import { PAGES } from "../content/pages";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.udrzba);

/**
 * Bankomat mimo provoz. Při odstávce sem jde celý web přesměrovat, návod je
 * v 04-technicka-specifikace.md.
 */
export default function Maintenance() {
  return (
    <section className="bg-orange">
      <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16">
        <div>
          <h1 className="h1">
            Bankomat je <mark>mimo provoz</mark>
          </h1>
          <p className="lead mt-6 max-w-lg">
            Web právě opravujeme. Zkus to za chvíli znovu, o nic nepřijdeš: hotové lekce i rozehraná hra
            zůstávají v tvém prohlížeči.
          </p>
          <p className="mt-6 max-w-lg border-t-2 border-ink pt-5">
            <strong>A když ti skutečný bankomat nevydá peníze?</strong> Vyfoť si obrazovku a adresu, zapiš si
            čas a hned zavolej své bance na číslo na kartě. Výběr u ní reklamuj.
          </p>
        </div>
        <div
          aria-hidden
          className="mx-auto w-full max-w-sm rounded-t-[2rem] bg-ink p-6 pb-0 text-paper sm:p-8 sm:pb-0"
        >
          <div className="rounded-lg bg-green p-6">
            <p className="tight text-4xl uppercase leading-none">Omlouváme se</p>
            <p className="mt-3 text-lg">Kartu máš pořád v ruce. Všechno je v pořádku.</p>
          </div>
          <div className="mt-6 flex items-end justify-between gap-6">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }, (_, i) => (
                <span
                  key={i}
                  className="tight flex h-10 w-10 items-center justify-center rounded bg-border text-xl text-ink"
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <span className="mb-2 h-3 w-24 rounded-full bg-muted" />
          </div>
          <div className="mx-auto mt-8 h-4 w-full rounded-full bg-muted" />
          <div className="mx-auto w-3/4 bg-paper px-5 pb-6 pt-5 text-ink">
            <p className="tight text-2xl uppercase leading-none">Vydáno: 0 Kč</p>
            <p>Důvod: opravujeme web</p>
          </div>
        </div>
      </div>
    </section>
  );
}
