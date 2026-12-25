import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.udrzba);

/** Při odstávce sem jde celý web přesměrovat, návod je v 04-technicka-specifikace.md. */
export default function Maintenance() {
  return (
    <PageHero
      vec="naplast"
      title="Bankomat je mimo provoz"
      lead="Web právě opravujeme. Zkus to za chvíli znovu, o nic nepřijdeš: hotové lekce i rozehraná hra zůstávají v tvém prohlížeči."
    >
      <p className="max-w-lg text-lg">
        <strong>A když ti skutečný bankomat nevydá peníze?</strong> Vyfoť si obrazovku a adresu, zapiš si čas
        a hned zavolej své bance na číslo na kartě. Výběr u ní reklamuj.
      </p>
    </PageHero>
  );
}
