import { Link } from "react-router";
import { Newsletter } from "../components/Newsletter";
import { PayStrip } from "../components/PayStrip";
import { PlayLink } from "../components/PlayLink";
import { SummitFacts } from "../components/SummitFacts";
import { TryEvent } from "../components/TryEvent";
import { FAQ } from "../content/faq";
import { LESSON } from "../content/lesson";
import { PAGES } from "../content/pages";
import { clock, PROGRAM } from "../content/program";
import { CLASS_SIZE, STATS } from "../content/stats";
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

export default function Home() {
  return (
    <>
      <section className="bg-orange text-ink">
        <div className="wrap pb-10 pt-6 md:pb-14 md:pt-10">
          <h1 className="text-[clamp(3.5rem,15.5vw,6rem)] leading-[0.94] md:text-[min(12.2vw,10.25rem)] md:leading-[0.98]">
            Tvoje peníze.
            <br />
            Tvoje budoucnost.
          </h1>
          <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-[3fr_2fr] md:items-end">
            <p className="lead max-w-2xl">
              Jsme studenti a učíme studenty zacházet s penězi. Připravujeme workshopy do škol,
              hru o prvních deseti letech s výplatou a na podzim 2027 konferenci s řediteli bank, fondů
              a firem.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 md:justify-self-end">
              <PlayLink className="btn btn-main">Zahrát si hru</PlayLink>
              <Link to="/skoly" className="link inline-flex min-h-11 items-center font-bold">
                Pozvat nás do školy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12 md:py-20">
        <h2 className="h2 mb-8 max-w-4xl md:mb-10">
          Na první výplatní pásce je 26&nbsp;000&nbsp;Kč. Kolik z&nbsp;nich je opravdu tvoje?
        </h2>
        <PayStrip />
      </section>

      <section className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <h2 className="h2">Vezmi třídu o dvaceti lidech</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-10">
            {STATS.map((s) => (
              <li key={s.seats}>
                <div aria-hidden className="grid grid-cols-10 gap-1 md:max-w-72 md:grid-cols-5 md:gap-1.5">
                  {Array.from({ length: CLASS_SIZE }, (_, i) => (
                    <span key={i} className={`aspect-[4/3] ${i < s.seats ? s.className : "bg-border"}`} />
                  ))}
                </div>
                <p className="mt-5 text-2xl leading-snug">
                  <strong className="tight text-3xl">{s.seats} z nich</strong> {s.text}
                </p>
                <a href={s.url} className="link small mt-2 inline-block text-muted">
                  {s.source}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-pink">
        <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="h2">Přijedeme k vám do třídy</h2>
            <p className="lead mt-5 max-w-lg">
              Workshop vede proškolený student, a když to jde, vezme s sebou někoho z praxe. Na střední a
              vysoké trvá 90 minut, v deváté třídě 45. Škola za něj neplatí.
            </p>
            <Link to="/skoly" className="btn btn-main mt-8">
              Objednat workshop
            </Link>
          </div>
          <Lesson />
        </div>
      </section>

      <section className="on-green bg-green text-paper">
        <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="h2">Každý rok se něco stane</h2>
            <p className="lead mt-5 max-w-lg">
              Ve hře Prvních 10 let ti je osmnáct a každý rok se něco stane. Tady máš ukázku z
              dvanácti událostí. Celá hra zabere asi čtvrt hodiny a na konci uvidíš, které rozhodnutí
              tě stálo nejvíc.
            </p>
            <PlayLink className="btn btn-main mt-8">Zahrát si celou hru</PlayLink>
          </div>
          <div className="self-start">
            <TryEvent />
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink text-paper">
        <div className="wrap py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="h2">
              U stolu sedí šest studentů a jeden ředitel. Máte patnáct minut.
            </h2>
            <div className="lg:justify-self-end">
              <p className="lead max-w-md">
                Speed-mentoring je hlavní část I4F Summitu. Čekáme 300 studentů a 20 lidí z vedení
                bank, fondů a velkých firem.
              </p>
              <div className="mt-4">
                <SummitFacts />
              </div>
            </div>
          </div>
          <DayStrip />
          <Link to="/summit" className="btn btn-main mt-10">
            Projít program Summitu
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <h2 className="h2">Rychlé odpovědi</h2>
          <dl className="mt-8 space-y-7">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="text-xl font-bold">{f.q}</dt>
                <dd className="mt-1 max-w-prose">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="self-start border-t-[12px] border-orange pt-6">
          <h2 className="h3">Hledáme první partnery</h2>
          <p className="mt-3">
            Potřebujeme peníze na sál a jídlo, lidi z vedení na jeden den a zadání pro soutěž. Partner
            od nás dostane setkání se studenty, kteří si zrovna vybírají první banku, školu a práci.
          </p>
          <Link to="/partneri" className="link mt-4 inline-flex min-h-11 items-center font-bold">
            Co nabízíme partnerům
          </Link>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

/** Průběh workshopu v měřítku: výška bloku odpovídá minutám. */
function Lesson() {
  return (
    <ol>
      {LESSON.map((l) => (
        <li
          key={l.title}
          style={{ minHeight: `${l.minutes * 0.31}rem` }}
          className={`flex gap-4 px-4 py-2 md:gap-8 md:px-6 ${l.className}`}
        >
          <span className="tight tnum w-20 shrink-0 text-2xl leading-tight">{l.minutes} min</span>
          <span className="leading-snug">
            <strong className="md:text-xl">{l.title}</strong>
            {l.minutes > 10 && <span className="block">{l.detail}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

const BLOCK_COLORS = ["bg-border", "bg-pink", "bg-paper", "bg-green text-paper", "bg-border", "bg-orange", "bg-pink", "bg-paper", "bg-border"];

/** Den Summitu jako pásek od 9 do 17 hodin, šířka bloku odpovídá délce. */
function DayStrip() {
  const total = PROGRAM.at(-1)!.to - PROGRAM[0].from;
  return (
    <div aria-hidden className="mt-12 hidden md:block">
      <div className="flex h-36 text-ink">
        {PROGRAM.map((b, i) => (
          <div
            key={b.from}
            style={{ width: `${((b.to - b.from) / total) * 100}%` }}
            className={`overflow-hidden border-r-2 border-ink p-3 leading-tight ${BLOCK_COLORS[i]}`}
          >
            {b.to - b.from >= 60 && <strong className="hyphens-auto text-[1.0625rem]">{b.short}</strong>}
          </div>
        ))}
      </div>
      <div className="tnum mt-2 flex justify-between">
        <span>{clock(PROGRAM[0].from)}</span>
        <span>{clock(PROGRAM.at(-1)!.to)}</span>
      </div>
    </div>
  );
}
