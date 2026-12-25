import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site, type Person } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.oProjektu);

const YEAR = [
  { when: "Zima a jaro", what: "Skládáme tým, zakládáme spolek a oslovujeme partnery." },
  { when: "Červen", what: "Hru a workshop zkoušíme s jednou nebo dvěma třídami." },
  { when: "Září a říjen", what: "Spouštíme workshopy ve školách, ligu tříd a soutěž I4F Challenge." },
  { when: "Listopad", what: "Summit pro 300 studentů. Datum a místo teprve potvrzujeme." },
];

const GOALS = [
  { n: "15", what: "škol s workshopem" },
  { n: "1 500", what: "studentů ve třídách" },
  { n: "3 000", what: "odehraných her" },
  { n: "300", what: "lidí na Summitu" },
];

export default function About() {
  return (
    <>
      <PageHero
        photo="tym"
        title="O penězích se doma nemluví"
        lead="A ve škole málo. Tak o nich mluvíme my: studenti se studenty, bez poučování a bez prodeje."
      />
      <section className="wrap sec grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="lead max-w-prose space-y-5">
          {site.founderStory && <p>{site.founderStory}</p>}
          <p>
            Když se mladých zeptáte, co by jim s penězi nejvíc pomohlo, chtějí lidi z praxe, skutečné příběhy
            a možnost si věci vyzkoušet. Podle toho jsme I4F poskládali.
          </p>
          <p>
            Lekce stojí na dokladech, které každý jednou dostane do ruky. Hra nechá udělat chyby nanečisto.
            Workshopy vedou studenti. A na Summitu se dá zeptat přímo lidí, kteří o penězích rozhodují.
          </p>
          <p>Začínáme v roce 2027. Tenhle web, lekce a hra už fungují, zbytek právě chystáme.</p>
        </div>
        <div className="self-start rounded-xl border border-border bg-mist p-6 md:p-8">
          <h2 className="h3">Co chceme stihnout v roce 2027</h2>
          <dl className="bars mt-4">
            {GOALS.map((g) => (
              <div key={g.what} className="flex items-baseline gap-5 py-3.5">
                <dt className="tight tnum w-20 shrink-0 text-3xl leading-none text-brandtext">{g.n}</dt>
                <dd className="text-lg">{g.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap sec">
          <h2 className="h2">Jak to půjde za sebou</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {YEAR.map((y) => (
              <li key={y.when} className="border-t border-border pt-4">
                <h3 className="h3">{y.when}</h3>
                <p className="mt-2 text-muted">{y.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap sec grid gap-14">
        <People
          title="Tým"
          people={site.team}
          empty="Tým se právě skládá. Hledáme lidi na obsah workshopů, sociální sítě a produkci Summitu."
        />
        <People
          title="Patroni a odborný garant"
          people={[...(site.guarantor ? [site.guarantor] : []), ...site.patrons]}
          empty="Zatím je hledáme. Garant bude kontrolovat, že lekce, workshopy i hra odpovídají skutečnosti."
        />
        <Link to="/zapoj-se" className="btn btn-main justify-self-start">
          Přidat se do týmu
        </Link>
      </section>

      <section className="border-t border-border bg-mist">
        <div className="wrap sec grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 className="h2">Kam jdou peníze</h2>
          {site.association ? (
            <p className="lead max-w-prose">
              {site.association.name}, IČO {site.association.ico}, {site.association.address}.{" "}
              {site.association.accountUrl && (
                <a href={site.association.accountUrl} className="link">
                  Transparentní účet
                </a>
              )}
            </p>
          ) : (
            <p className="lead max-w-prose">
              Učíme číst výplatní pásky, tak nemůžeme mít nepřehledné účetnictví. Zakládáme spolek s
              transparentním účtem, na kterém partneři i školy uvidí každou platbu. Název, IČO a odkaz na účet
              doplníme hned po zápisu.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

function People({ title, people, empty }: { title: string; people: Person[]; empty: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
      <h2 className="h2">{title}</h2>
      {people.length === 0 ? (
        <p className="lead max-w-prose text-muted">{empty}</p>
      ) : (
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((p) => (
            <li key={p.name}>
              {p.photo && (
                <img src={p.photo} alt="" width={280} height={350} loading="lazy" className="w-full" />
              )}
              <h3 className="mt-4 text-2xl">{p.name}</h3>
              <p>{[p.role, p.school].filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
