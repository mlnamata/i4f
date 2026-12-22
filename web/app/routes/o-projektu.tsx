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
        title="Proč vzniklo I4F"
        lead="Žádný student by neměl odejít ze školy bez základních finančních dovedností."
      />
      <section className="wrap section grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="max-w-prose space-y-5">
          {site.founderStory && <p>{site.founderStory}</p>}
          <p>
            Mladí mají o penězích základní povědomí, ale chybí jim praxe. Jako nejpřínosnější formát
            hodnotí setkání s lidmi z oboru, skutečné příběhy a praktická cvičení. Na tom I4F stojí.
          </p>
          <p>
            Děláme workshopy ve školách, vyvíjíme hru Prvních 10 let a chystáme I4F Summit, kde si
            studenti sednou ke stolu s řediteli bank, fondů a velkých firem.
          </p>
          <p>
            Do roku 2030 chceme být nejznámější studentskou platformou pro finance a podnikání v Česku.
          </p>
        </div>
        <div>
          <h2 className="h3">Cíle pro první rok</h2>
          <dl className="mt-4 space-y-4">
            {[
              ["15", "zapojených škol"],
              ["1 500", "studentů na workshopech"],
              ["3 000", "odehraných her"],
              ["300", "účastníků Summitu"],
            ].map(([n, label]) => (
              <div key={label} className="flex flex-row-reverse items-baseline justify-end gap-3">
                <dt>{label}</dt>
                <dd className="font-display text-3xl font-extrabold">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section space-y-14">
          <People title="Tým" people={site.team} empty="Tým právě skládáme. Hledáme lidi na obsah, sítě i produkci konference." />
          <People
            title="Rada patronů a odborný garant"
            people={[...(site.guarantor ? [site.guarantor] : []), ...site.patrons]}
            empty="Jména zveřejníme, až je potvrdíme. Garant bude kontrolovat věcnou správnost workshopů i hry."
          />
          <Link to="/zapoj-se" className="btn btn-primary">
            Chci se zapojit
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Transparentnost</h2>
        {site.association ? (
          <p className="mt-5 max-w-prose">
            {site.association.name}, IČO {site.association.ico}, {site.association.address}.{" "}
            {site.association.accountUrl && (
              <a href={site.association.accountUrl} className="link">
                Transparentní účet
              </a>
            )}
          </p>
        ) : (
          <p className="mt-5 max-w-prose">
            Zakládáme spolek s transparentním účtem, aby bylo vidět, kam jdou peníze partnerů. Údaje
            tu zveřejníme po zápisu do rejstříku.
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
                <img src={p.photo} alt="" width={280} height={350} loading="lazy" className="w-full rounded-card" />
              )}
              <h3 className="mt-4 font-display text-xl font-bold">{p.name}</h3>
              <p>{[p.role, p.school].filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
