import { Link } from "react-router";
import { AskTable } from "../components/AskTable";
import { ClassSeats } from "../components/ClassSeats";
import { CoinJar } from "../components/CoinJar";
import { Desk } from "../components/lekce/Desk";
import { Newsletter } from "../components/Newsletter";
import { PayStrip } from "../components/PayStrip";
import { PlayLink } from "../components/PlayLink";
import { SummitFacts } from "../components/SummitFacts";
import { TryEvent } from "../components/TryEvent";
import { FAQ } from "../content/faq";
import { PAGES } from "../content/pages";
import { SITE_URL } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta(PAGES.home, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Invest4Future",
        alternateName: "I4F",
        ...(SITE_URL && { url: SITE_URL, logo: `${SITE_URL}/brand/i4f-plna-tmava.svg` }),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });

const DOORS = [
  { to: "/nauc-se", title: "Studuju", text: "Sedm lekcí a hra. Zdarma, bez registrace, na mobilu." },
  { to: "/skoly", title: "Učím", text: "Přijedeme s hotovou hodinou. Nebo si ji stáhněte a odučte sami." },
  {
    to: "/partneri",
    title: "Jsem z firmy",
    text: "Půjčte nám sál, čas lidí z vedení nebo peníze na první ročník.",
  },
];

export default function Home() {
  return (
    <>
      <section className="on-green overflow-hidden bg-green text-paper">
        <div className="wrap grid gap-x-14 gap-y-10 pb-12 pt-8 md:pb-16 lg:grid-cols-[6fr_5fr] lg:items-end lg:pt-10">
          <div className="lg:self-center">
            <h1 className="text-[clamp(3.4rem,15vw,5.5rem)] lg:text-[min(8.2vw,7.9rem)]">
              Na pásce 26&nbsp;tisíc. Zbyde ti <mark>devět.</mark>
            </h1>
            <p className="lead mt-6 max-w-xl">
              Zaplať nájem a jídlo a uvidíš. Jsme studenti a učíme studenty zacházet s penězi, než přijde
              první skutečná výplata.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink className="btn btn-main">Zahrát si hru</PlayLink>
              <Link
                to="/nauc-se/vyplatni-paska"
                className="link inline-flex min-h-11 items-center text-lg font-bold"
              >
                Proč je na pásce míň než ve smlouvě?
              </Link>
            </div>
          </div>
          <CoinJar />
        </div>
      </section>

      <nav aria-label="Kam dál" className="on-yellow bg-yellow">
        <ul className="wrap grid divide-ink max-md:divide-y-2 md:grid-cols-3 md:divide-x-2">
          {DOORS.map((d) => (
            <li key={d.to} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <Link to={d.to} className="group block py-7 md:py-9">
                <span className="h2 tight block uppercase leading-none decoration-[5px] underline-offset-8 group-hover:underline">
                  {d.title}
                </span>
                <span className="mt-2 block max-w-xs text-lg leading-snug">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="wrap sec">
        <div className="mb-8 grid gap-4 md:mb-12 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
          <h2 className="h2">Co s těmi devíti tisíci uděláš ty?</h2>
          <p className="lead">
            Zábava, rezerva, nebo investice. Posuň hranice a podívej se, kde s tím budeš za deset let.
          </p>
        </div>
        <PayStrip />
      </section>

      <section className="bg-mist">
        <div className="wrap sec">
          <h2 className="h2 max-w-4xl">Sedm papírů, které v příštích letech dostaneš do ruky</h2>
          <p className="lead mb-14 mt-4 max-w-prose">
            Každý z nich tě může stát peníze, když ho neumíš přečíst. Projdi si je dřív nanečisto, jeden
            zabere asi šest minut.
          </p>
          <Desk row />
        </div>
      </section>

      <section className="on-dark bg-ink text-paper">
        <div className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="h2">
              Je ti osmnáct. <span className="text-pink">Každý rok se něco stane.</span>
            </h2>
            <p className="lead mt-5 max-w-lg">
              Tohle je jedna z dvanácti událostí ze hry Prvních 10 let. Rozhodni se a uvidíš, co by
              následovalo. Celá hra zabere asi čtvrt hodiny a na konci ti řekne, co tě stálo nejvíc.
            </p>
            <PlayLink className="btn btn-main mt-8">Zahrát si celou hru</PlayLink>
          </div>
          <div className="on-light self-start">
            <TryEvent />
          </div>
        </div>
      </section>

      <section className="bg-pink">
        <div className="wrap sec">
          <div className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
            <h2 className="h2">Vezměte si třídu o dvaceti lidech</h2>
            <div>
              <p className="lead">
                O penězích se ve škole mluví málo a od stolu. Přijedeme k vám na jednu hodinu, bez učebnice a
                bez prodeje.
              </p>
              <Link to="/skoly" className="btn btn-main mt-6">
                Workshop pro školy
              </Link>
            </div>
          </div>
          <div className="mt-14">
            <ClassSeats />
          </div>
        </div>
      </section>

      <section className="bg-orange">
        <div className="wrap sec grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AskTable />
          <div>
            <h2 className="h2">Šest studentů, jeden host z vedení, patnáct minut</h2>
            <p className="lead mt-5">
              Na I4F Summitu si sedneš k jednomu stolu s někým, kdo řídí banku, fond nebo velkou firmu. Ptáš
              se ty. Chystáme místo pro 300 studentů a asi 20 hostů.
            </p>
            <div className="mt-4">
              <SummitFacts />
            </div>
            <Link to="/summit" className="btn btn-main mt-8">
              Program Summitu
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap sec grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <h2 className="h2">Na co se lidi ptají</h2>
        <dl className="gap-x-12 md:columns-2">
          {FAQ.map((f) => (
            <div key={f.q} className="mb-8 break-inside-avoid">
              <dt className="text-xl font-bold leading-snug">{f.q}</dt>
              <dd className="mt-1.5">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Newsletter />
    </>
  );
}
