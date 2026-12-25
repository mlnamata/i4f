import { Desk } from "../../components/lekce/Desk";
import { Dlazdice, Zed } from "../../components/Dlazdice";
import { PageHero } from "../../components/PageHero";
import { PAGES } from "../../content/pages";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.naucSe);

export default function Learn() {
  return (
    <>
      <PageHero
        vec="uctenka"
        title="Sedm papírů, které tě budou stát peníze"
        lead="Výplatní páska, smlouva na brigádu, reklama na půjčku. Každá lekce je jeden doklad, který v příštích letech dostaneš do ruky. Vezmi si ho dřív nanečisto."
      >
        <span className="text-lg">Zdarma, bez registrace. Postup se ukládá jen do tvého prohlížeče.</span>
      </PageHero>
      <section>
        <h2 className="h2 wrap pb-8 pt-16 md:pt-20">Začni kteroukoli</h2>
        <Desk />
      </section>
      <Zed cols={2}>
        <Dlazdice vec="lupa" to="/nauc-se/slovnicek" title="Nerozumíš slovu?" cols={2} as="h2">
          RPSN, jistina, fixace, prohlášení poplatníka. Ve slovníčku jsou vysvětlené jednou větou.
        </Dlazdice>
        <Dlazdice vec="telefon" to="/kontakt" title="Chybí ti tu něco?" cols={2} as="h2">
          Máš v ruce papír, kterému nerozumíš, a lekce o něm není? Napiš nám, co to je.
        </Dlazdice>
      </Zed>
    </>
  );
}
