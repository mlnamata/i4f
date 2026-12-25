import { Link } from "react-router";
import { ClassSeats } from "../components/ClassSeats";
import { Desk } from "../components/lekce/Desk";
import { Newsletter } from "../components/Newsletter";
import { Payday } from "../components/Payday";
import { PayStrip } from "../components/PayStrip";
import { Photo } from "../components/Photo";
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
      <section className="bg-mist">
        <div className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-20 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.75rem,6.2vw,5.25rem)]">Na pásce 26&nbsp;tisíc. Zbyde ti devět.</h1>
            <p className="lead mt-6 max-w-xl text-muted">
              Jsme studenti a učíme studenty zacházet s penězi dřív, než přijde první skutečná výplata. V
              lekcích, ve hře, ve třídách a na konferenci s lidmi z vedení bank a firem.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink className="btn btn-main">Zahrát si hru</PlayLink>
              <Link to="/skoly" className="link inline-flex min-h-11 items-center text-lg font-semibold">
                Pozvat nás do školy
              </Link>
            </div>
          </div>
          <div className="relative pb-24 sm:pb-16">
            <Photo
              name="byt"
              first
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/5] sm:aspect-[4/3] sm:object-[50%_50%] lg:aspect-[5/5.2]"
            />
            <div className="absolute inset-x-4 bottom-0 sm:left-auto sm:right-6 sm:w-96 lg:-left-10 lg:right-auto">
              <Payday />
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Kam dál" className="border-y border-border">
        <ul className="wrap grid divide-border max-md:divide-y md:grid-cols-3 md:divide-x">
          {DOORS.map((d) => (
            <li key={d.to} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <Link to={d.to} className="group block py-7 md:py-9">
                <span className="tight block text-2xl leading-tight underline-offset-4 group-hover:text-brandtext group-hover:underline">
                  {d.title}
                </span>
                <span className="mt-1.5 block max-w-sm text-muted">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="wrap sec">
        <div className="mb-10 max-w-2xl md:mb-14">
          <h2 className="h2">Co s těmi devíti tisíci uděláš ty?</h2>
          <p className="lead mt-4 text-muted">
            Zábava, rezerva, nebo investice. Posuň hranice a podívej se, kde s tím budeš za deset let.
          </p>
        </div>
        <PayStrip />
      </section>

      <section className="border-y border-border bg-mist">
        <div className="wrap sec">
          <div className="mb-10 max-w-2xl md:mb-14">
            <h2 className="h2">Sedm papírů, které v příštích letech dostaneš do ruky</h2>
            <p className="lead mt-4 text-muted">
              Každý z nich tě může stát peníze, když ho neumíš přečíst. Projdi si je dřív nanečisto, jeden
              zabere asi šest minut.
            </p>
          </div>
          <Desk row />
        </div>
      </section>

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="h2">Je ti osmnáct. Každý rok se něco stane.</h2>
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

      <section className="wrap sec">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Photo name="trida" className="aspect-[3/2]" />
          <div>
            <h2 className="h2">Přijedeme k vám na jednu hodinu</h2>
            <p className="lead mt-5 max-w-lg text-muted">
              O penězích se ve škole mluví málo a od stolu. Workshop vede proškolený student, třída u něj
              hraje hru a vy na konci dostanete výsledky. Bez učebnice, bez prodeje, zdarma.
            </p>
            <Link to="/skoly" className="btn btn-main mt-8">
              Workshop pro školy
            </Link>
          </div>
        </div>
        <h3 className="tight mt-16 border-t border-border pt-10 text-2xl md:mt-24">
          Jak to vypadá ve třídě o dvaceti lidech
        </h3>
        <div className="mt-8">
          <ClassSeats />
        </div>
      </section>

      <section className="border-y border-border bg-mist">
        <div className="wrap sec grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="max-lg:order-2">
            <h2 className="h2">Šest studentů, jeden host z vedení, patnáct minut</h2>
            <p className="lead mt-5 text-muted">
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
          <Photo name="stul" className="aspect-[3/2]" />
        </div>
      </section>

      <section className="wrap sec grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <h2 className="h2">Na co se lidi ptají</h2>
        <dl className="bars">
          {FAQ.map((f) => (
            <div key={f.q} className="grid gap-x-10 gap-y-1.5 py-6 first:pt-0 md:grid-cols-[5fr_7fr]">
              <dt className="text-lg font-semibold leading-snug">{f.q}</dt>
              <dd className="text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Newsletter />
    </>
  );
}
