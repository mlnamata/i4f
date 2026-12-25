import { Link } from "react-router";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { Pruh } from "../components/Obrazek";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site, type Person } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.oProjektu);

const YEAR = [
  { vec: "kytka", when: "Zima a jaro", what: "Skládáme tým, zakládáme spolek a oslovujeme partnery." },
  { vec: "ovladac", when: "Červen", what: "Hru a workshop zkoušíme s jednou nebo dvěma třídami." },
  {
    vec: "batoh",
    when: "Září a říjen",
    what: "Spouštíme workshopy ve školách, ligu tříd a soutěž I4F Challenge.",
  },
  { vec: "konfety", when: "Listopad", what: "Summit pro 300 studentů. Datum a místo teprve potvrzujeme." },
] as const;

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
        photo="parta"
        title="O penězích se doma nemluví"
        lead="A ve škole málo. Tak o nich mluvíme my: studenti se studenty, bez poučování a bez prodeje."
      />
      <section className="wrap sec">
        <div className="gap-x-16 text-xl leading-relaxed md:columns-2 md:text-2xl md:leading-relaxed [&>p]:mb-6 [&>p]:break-inside-avoid">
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
      </section>

      <section className="on-pink bg-fun">
        <div className="wrap sec">
          <h2 className="h2">Co chceme stihnout v roce 2027</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {GOALS.map((g) => (
              <div key={g.what}>
                <dt className="huge tnum whitespace-nowrap text-[clamp(4.5rem,10.5vw,9.5rem)]">{g.n}</dt>
                <dd className="mt-3 text-xl">{g.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Jak to půjde za sebou</h2>
        <Zed cols={4} ordered>
          {YEAR.map((y) => (
            <Dlazdice key={y.when} vec={y.vec} title={y.when} cols={4}>
              {y.what}
            </Dlazdice>
          ))}
        </Zed>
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

      <Pruh vec="trezor">
        <h2 className="h2">Kam jdou peníze</h2>
        {site.association ? (
          <p className="lead mt-5 max-w-prose">
            {site.association.name}, IČO {site.association.ico}, {site.association.address}.{" "}
            {site.association.accountUrl && (
              <a href={site.association.accountUrl} className="link">
                Transparentní účet
              </a>
            )}
          </p>
        ) : (
          <p className="lead mt-5 max-w-prose">
            Učíme číst výplatní pásky, tak nemůžeme mít nepřehledné účetnictví. Zakládáme spolek s
            transparentním účtem, na kterém partneři i školy uvidí každou platbu. Název, IČO a odkaz na účet
            doplníme hned po zápisu.
          </p>
        )}
      </Pruh>
    </>
  );
}

function People({ title, people, empty }: { title: string; people: Person[]; empty: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
      <h2 className="h2">{title}</h2>
      {people.length === 0 ? (
        <p className="lead max-w-prose">{empty}</p>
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
