import { AskTable } from "../components/AskTable";
import { Newsletter } from "../components/Newsletter";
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
  { title: "Se třídou", text: "Učitel přihlásí skupinu a přijede s vámi." },
  { title: "Přes ligu ve hře", text: "Třídy z čela žebříčku dostanou místa přednostně." },
  { title: "Přes I4F Challenge", text: "Tým řeší zadání od firmy. Čtyři nejlepší prezentují na pódiu." },
  { title: "V registraci", text: "Zbylá místa rozdáme podle pořadí. Dáme vědět v novinkách." },
];

export default function Summit() {
  return (
    <>
      <PageHero
        title="I4F Summit 2027"
        lead="Jeden den, 300 studentů a asi 20 lidí z vedení bank, fondů a velkých firem. Žádné vizitky a žádný prodej. Ptáš se ty."
        photo="sal"
        caption="Ilustrační snímek. Sál teprve vybíráme."
      >
        <a href="#novinky" className="btn btn-main">
          Dát mi vědět o registraci
        </a>
        <SummitFacts />
      </PageHero>

      <section className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <h2 className="h2">Den od devíti do pěti</h2>
          <p className="lead mt-5">
            Hlavně pro třeťáky, čtvrťáky a vysokoškoláky. Deváťáci mají vlastní Junior zónu s hrou.
          </p>
          <p className="mt-4 text-muted">
            Tohle je návrh programu. Časy a jména hostů potvrdíme, než otevřeme registraci.
          </p>
        </div>
        {/* Výška řádku odpovídá délce bloku. */}
        <ol className="bars overflow-hidden rounded-xl border border-border">
          {PROGRAM.map((b) => (
            <li
              key={b.from}
              style={{ minHeight: `${(b.to - b.from) * 1.7}px` }}
              className={`flex gap-4 px-4 py-3 md:gap-8 md:px-6 ${b.highlight ? "bg-brand text-onbrand" : ""}`}
            >
              <time className="tight tnum w-16 shrink-0 text-xl leading-snug">{clock(b.from)}</time>
              <div>
                <h3 className="text-xl">{b.title}</h3>
                {b.detail && <p className="mt-0.5">{b.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">Na co se zeptáš ty?</h2>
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

      <section className="border-b border-border">
        <div className="wrap sec">
          <h2 className="h2">Čtyři cesty dovnitř</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map((w) => (
              <li key={w.title} className="border-t border-border pt-5">
                <h3 className="h3">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap sec grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <h2 className="h2">Než přijedeš</h2>
        <ul className="lead max-w-prose space-y-4">
          <li>
            <strong>Ještě ti není 18?</strong> Přijeď se školou, nebo přines souhlas rodičů.
          </li>
          <li>
            <strong>Bude se fotit.</strong> Při registraci zaškrtneš, jestli na fotkách chceš být.
          </li>
          <li>
            <strong>Nic si nekoupíš.</strong> Partneři nesmějí prodávat ani sbírat kontakty.
          </li>
          <li>
            <strong>Připrav si dvě otázky.</strong> Ty, na které se jinak nemáš koho zeptat.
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
