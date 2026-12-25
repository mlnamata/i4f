import { Desk } from "../../components/lekce/Desk";
import { PageHero } from "../../components/PageHero";
import { PlayLink } from "../../components/PlayLink";
import { Link } from "react-router";
import { PAGES } from "../../content/pages";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.naucSe);

export default function Learn() {
  return (
    <>
      <PageHero
        photo="papiry"
        title="Sedm papírů, které tě budou stát peníze"
        lead="Výplatní páska, smlouva na brigádu, reklama na půjčku. Každá lekce je jeden doklad, který v příštích letech dostaneš do ruky. Vezmi si ho dřív nanečisto."
      >
        <span className="text-muted">Zdarma, bez registrace. Postup se ukládá jen do tvého prohlížeče.</span>
      </PageHero>
      <section>
        <div className="wrap sec">
          <h2 className="sr-only">Lekce</h2>
          <Desk />
        </div>
      </section>
      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">Vyzkoušej to ve hře</h2>
            <p className="lead mt-4 max-w-prose">
              Prvních 10 let života s výplatou za čtvrt hodiny. Nájem, dluhy, propad na burze i SMS od
              „banky“.
            </p>
            <PlayLink className="btn btn-main mt-8">Zahrát si hru</PlayLink>
          </div>
          <div className="lg:border-l lg:border-onbrand/30 lg:pl-16">
            <h2 className="h2">Nerozumíš slovu?</h2>
            <p className="lead mt-4 max-w-prose">
              RPSN, jistina, fixace, prohlášení poplatníka. Ve slovníčku jsou vysvětlené jednou větou.
            </p>
            <Link
              to="/nauc-se/slovnicek"
              className="link mt-6 inline-flex min-h-11 items-center text-lg font-bold"
            >
              Otevřít slovníček
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
