import { AskTable } from "../components/AskTable";
import { Newsletter } from "../components/Newsletter";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { PageHero } from "../components/PageHero";
import { SummitFacts } from "../components/SummitFacts";
import { PAGES } from "../content/pages";
import { clock, PROGRAM } from "../content/program";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta(
    PAGES.summit,
    site.summitDate && site.summitVenue
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          name: "I4F Summit 2027",
          description: PAGES.summit.description,
          startDate: site.summitDate,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: site.summitVenue, address: site.summitVenue },
          organizer: { "@type": "Organization", name: "Invest4Future" },
          isAccessibleForFree: true,
        }
      : undefined,
  );

const WAYS = [
  { vec: "lavice", title: "Se třídou", text: "Učitel přihlásí skupinu a přijede s vámi." },
  { vec: "ninja", title: "Přes ligu ve hře", text: "Třídy z čela žebříčku dostanou místa přednostně." },
  {
    vec: "papiry",
    title: "Přes I4F Challenge",
    text: "Tým řeší zadání od firmy. Čtyři nejlepší prezentují na pódiu.",
  },
  { vec: "hodiny", title: "V registraci", text: "Zbylá místa rozdáme podle pořadí. Dáme vědět v novinkách." },
] as const;

export default function Summit() {
  return (
    <>
      <PageHero
        title="I4F Summit 2027"
        lead="Jeden den, 300 studentů a asi 20 lidí z vedení bank, fondů a velkých firem. Žádné vizitky a žádný prodej. Ptáš se ty."
        photo="kulaty"
      >
        <a href="#novinky" className="btn btn-main">
          Dát mi vědět o registraci
        </a>
        <SummitFacts />
      </PageHero>

      <section className="wrap sec">
        <h2 className="h2">Den od devíti do pěti</h2>
        <div className="mt-5 grid gap-x-16 gap-y-3 md:grid-cols-2">
          <p className="lead">
            Hlavně pro třeťáky, čtvrťáky a vysokoškoláky. Deváťáci mají vlastní Junior zónu s hrou.
          </p>
          <p className="lead">
            Tohle je návrh programu. Časy a jména hostů potvrdíme, než otevřeme registraci.
          </p>
        </div>
        {/* Výška řádku odpovídá délce bloku. */}
        <ol className="mt-10 space-y-1.5">
          {PROGRAM.map((b) => (
            <li
              key={b.from}
              style={{ minHeight: `${(b.to - b.from) * 1.9}px` }}
              className={`flex gap-4 px-4 py-4 md:gap-12 md:px-7 ${b.highlight ? "bg-brand text-onbrand" : "bg-mark"}`}
            >
              <time className="huge tnum w-[4.5rem] shrink-0 pt-1 text-4xl md:w-36 md:text-6xl">
                {clock(b.from)}
              </time>
              <div>
                <h3 className="text-2xl md:text-4xl">{b.title}</h3>
                {b.detail && <p className="mt-1 md:text-lg">{b.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h1">Na co se zeptáš ty?</h2>
            <p className="lead mt-5 max-w-lg">
              U každého stolu sedí šest studentů a jeden host. Po patnácti minutách se hosté posunou o stůl
              dál. Klepni na místo u stolu a uvidíš, na co se dá ptát.
            </p>
          </div>
          <div className="on-light">
            <AskTable />
          </div>
        </div>
      </section>

      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Čtyři cesty dovnitř</h2>
        <Zed cols={4}>
          {WAYS.map((w) => (
            <Dlazdice key={w.title} vec={w.vec} title={w.title} cols={4}>
              {w.text}
            </Dlazdice>
          ))}
        </Zed>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Než přijedeš</h2>
        <ul className="mt-10 grid gap-x-16 gap-y-9 text-lg md:grid-cols-2">
          <li>
            <strong className="tight block text-3xl leading-tight">Ještě ti není 18?</strong> Přijeď se
            školou, nebo přines souhlas rodičů.
          </li>
          <li>
            <strong className="tight block text-3xl leading-tight">Bude se fotit.</strong> Při registraci
            zaškrtneš, jestli na fotkách chceš být.
          </li>
          <li>
            <strong className="tight block text-3xl leading-tight">Nic si nekoupíš.</strong> Partneři nesmějí
            prodávat ani sbírat kontakty.
          </li>
          <li>
            <strong className="tight block text-3xl leading-tight">Připrav si dvě otázky.</strong> Ty, na
            které se jinak nemáš koho zeptat.
          </li>
        </ul>
      </section>

      <Newsletter
        title="Míst je 300. Dáme ti vědět, až je otevřeme."
        lead="Pošleme datum, město a odkaz na registraci dřív, než je dáme na sítě."
      />
    </>
  );
}
