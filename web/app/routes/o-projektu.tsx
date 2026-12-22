import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site, type Person } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.oProjektu);

export default function About() {
  return (
    <>
      <PageHero
        tone="orange"
        title="Kdo jsme a proč to děláme"
        lead="Chceme, aby nikdo neodcházel ze školy bez základů: rozpočet, rezerva, dluhy, investice a podvody."
      />
      <section className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="lead max-w-prose space-y-5">
          {site.founderStory && <p>{site.founderStory}</p>}
          <p>
            Když se mladých zeptáte, co by jim s penězi nejvíc pomohlo, chtějí lidi z praxe, skutečné příběhy
            a možnost si věci vyzkoušet. Podle toho jsme I4F poskládali: workshopy vedou studenti, hra nechá
            každého udělat chyby nanečisto a na Summitu se dá zeptat přímo šéfů.
          </p>
          <p>
            Projekt začíná v roce 2027. Do roku 2030 chceme, aby nás znal každý student v Česku, kterého
            zajímají finance nebo podnikání.
          </p>
        </div>
        <div>
          <h2 className="h3">Co chceme stihnout v roce 2027</h2>
          <ul className="mt-4">
            {[
              "workshopy na 15 školách",
              "1 500 studentů ve třídách",
              "3 000 odehraných her",
              "300 lidí na prvním Summitu",
            ].map((goal) => (
              <li key={goal} className="border-t-2 border-ink py-3 text-xl">
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap grid gap-14 py-14 md:py-20">
          <People
            title="Tým"
            people={site.team}
            empty="Tým se právě skládá. Hledáme lidi na obsah workshopů, sociální sítě a produkci Summitu."
          />
          <People
            title="Patroni a odborný garant"
            people={[...(site.guarantor ? [site.guarantor] : []), ...site.patrons]}
            empty="Zatím je hledáme. Garant bude kontrolovat, že workshopy i hra odpovídají skutečnosti."
          />
          <Link to="/zapoj-se" className="btn btn-main justify-self-start">
            Přidat se do týmu
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-6 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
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
            Zakládáme spolek s transparentním účtem, aby partneři i školy viděli každou platbu. Název, IČO a
            odkaz na účet tu budou hned po zápisu do rejstříku.
          </p>
        )}
      </section>
    </>
  );
}

function People({ title, people, empty }: { title: string; people: Person[]; empty: string }) {
  return (
    <div>
      <h2 className="h2">{title}</h2>
      {people.length === 0 ? (
        <p className="mt-5 max-w-prose">{empty}</p>
      ) : (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
