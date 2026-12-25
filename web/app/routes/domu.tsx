import { Link } from "react-router";
import { ClassSeats } from "../components/ClassSeats";
import { kc } from "../../../minihra/engine/format.ts";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { Desk } from "../components/lekce/Desk";
import { Newsletter } from "../components/Newsletter";
import { PayStrip } from "../components/PayStrip";
import { Photo } from "../components/Photo";
import { PlayLink } from "../components/PlayLink";
import { Ruka } from "../components/Ruka";
import { Student } from "../components/Student";
import { SummitFacts } from "../components/SummitFacts";
import { TryEvent } from "../components/TryEvent";
import { FAQ } from "../content/faq";
import { PAGES } from "../content/pages";
import { SITE_URL } from "../lib/config";
import { FREE, PAY } from "../lib/decade";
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
  {
    to: "/nauc-se",
    vec: "mikina",
    title: "Studuju",
    text: "Sedm lekcí a hra. Zdarma, bez registrace, na mobilu.",
  },
  {
    to: "/skoly",
    vec: "lavice",
    title: "Učím",
    text: "Přijedeme s hotovou hodinou. Nebo si ji stáhněte a odučte sami.",
  },
  {
    to: "/partneri",
    vec: "hodiny",
    title: "Jsem z firmy",
    text: "Půjčte nám sál, čas lidí z vedení nebo peníze na první ročník.",
  },
] as const;

export default function Home() {
  return (
    <>
      <section className="on-brand overflow-hidden bg-brand text-onbrand">
        <div className="wrap grid gap-x-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="pb-6 pt-10 md:pt-16 lg:pb-12 lg:pt-12">
            <h1 className="huge text-[clamp(4.4rem,11.6vw,11.5rem)] lg:text-[clamp(5rem,min(9.4vw,13vh),11.5rem)] uppercase !leading-[0.95]">
              Na&nbsp;pásce 26&nbsp;tisíc. Zbyde ti&nbsp;devět.
            </h1>
            <p className="lead mt-7 max-w-xl">
              Jsme studenti a učíme studenty zacházet s penězi dřív, než přijde první skutečná výplata. V
              lekcích, ve hře, ve třídách a na konferenci s lidmi z vedení bank a firem.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink className="btn btn-main">Zahrát si hru</PlayLink>
              <Link to="/skoly" className="link tight inline-flex min-h-11 items-center text-[1.375rem]">
                Pozvat nás do školy
              </Link>
            </div>
          </div>
          <Student
            className="mx-auto w-[88%] max-w-md self-end lg:-ml-6 lg:w-[112%] lg:max-w-none"
            head={kc(PAY.salary)}
            rows={[
              ["Nájem", `−${kc(PAY.housing)}`],
              ["Jídlo, cesty, mobil", `−${kc(PAY.living)}`],
              ["Zbyde ti", kc(FREE)],
            ]}
          />
        </div>
      </section>

      <nav aria-label="Kam dál">
        <Zed cols={3}>
          {DOORS.map((d) => (
            <Dlazdice key={d.to} vec={d.vec} to={d.to} title={d.title} as="span">
              {d.text}
            </Dlazdice>
          ))}
        </Zed>
      </nav>

      <section className="bg-mark">
        <div className="wrap sec">
          <h2 className="h2 max-w-5xl">Co s těmi devíti tisíci uděláš ty?</h2>
          <p className="lead mb-10 mt-4 max-w-2xl md:mb-14">
            Zábava, rezerva, nebo investice. Posuň hranice a podívej se, kde s tím budeš za deset let.
          </p>
          <PayStrip />
        </div>
      </section>

      <section>
        <div className="wrap pb-10 pt-16 md:pb-14 md:pt-24">
          <h2 className="h2 max-w-5xl">Sedm papírů, které v příštích letech dostaneš do ruky</h2>
          <p className="lead mt-4 max-w-2xl">
            Každý z nich tě může stát peníze, když ho neumíš přečíst. Projdi si je dřív nanečisto, jeden
            zabere asi šest minut.
          </p>
        </div>
        <Desk />
      </section>

      <section className="on-brand overflow-hidden bg-brand text-onbrand">
        <div className="wrap grid gap-x-12 lg:grid-cols-[7fr_5fr]">
          <div className="pt-16 md:pt-24 lg:pb-24">
            <h2 className="h1">Je ti osmnáct. Každý rok se něco stane.</h2>
            <p className="lead mt-5 max-w-xl">
              Hra Prvních 10 let má dvanáct událostí a jednu z nich si můžeš zkusit hned tady dole. Celá
              zabere asi čtvrt hodiny a na konci ti řekne, co tě stálo nejvíc.
            </p>
            <PlayLink className="btn btn-main mt-8">Zahrát si celou hru</PlayLink>
          </div>
          <Ruka className="mx-auto -mb-10 mt-8 w-full max-w-md self-end lg:-mb-28 lg:mt-16 lg:max-w-none" />
        </div>
      </section>
      <TryEvent />

      <section className="bg-mark">
        <Photo name="hodina" sizes="100vw" className="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[21/9]" />
        <div className="wrap sec">
          <h2 className="h1">Přijedeme k vám na jednu hodinu</h2>
          <div className="mt-6 grid gap-x-16 gap-y-6 lg:grid-cols-[7fr_5fr] lg:items-end">
            <p className="lead max-w-2xl">
              O penězích se ve škole mluví málo a od stolu. Workshop vede proškolený student, třída u něj
              hraje hru a vy na konci dostanete výsledky. Bez učebnice, bez prodeje, zdarma.
            </p>
            <Link to="/skoly" className="btn btn-main justify-self-start lg:justify-self-end">
              Workshop pro školy
            </Link>
          </div>
          <h3 className="mb-8 mt-16 text-3xl md:mt-24 md:text-4xl">
            Jak to vypadá ve třídě o dvaceti lidech
          </h3>
          <ClassSeats />
        </div>
      </section>

      <section className="on-dark bg-ink text-paper">
        <Photo name="kulaty" sizes="100vw" className="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[21/9]" />
        <div className="wrap sec">
          <h2 className="h1">Šest studentů, jeden host z vedení, patnáct minut</h2>
          <div className="mt-8 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <p className="lead">
              Na I4F Summitu si sedneš k jednomu stolu s někým, kdo řídí banku, fond nebo velkou firmu. Ptáš
              se ty. Chystáme místo pro 300 studentů a asi 20 hostů.
            </p>
            <div>
              <SummitFacts />
              <Link to="/summit" className="btn btn-main mt-6">
                Program Summitu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Na co se lidi ptají</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="tight text-3xl leading-tight">{f.q}</dt>
              <dd className="mt-2 max-w-prose text-lg">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Newsletter />
    </>
  );
}
