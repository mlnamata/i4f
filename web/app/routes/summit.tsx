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
  { title: "Se školou", text: "Učitel přihlásí skupinu a přijede s vámi." },
  { title: "Přes ligu minihry", text: "Nejlepší třídy z týdenních žebříčků dostanou místa přednostně." },
  {
    title: "Přes I4F Challenge",
    text: "Týmové zadání od partnera. Čtyři finálové týmy prezentují na pódiu.",
  },
  { title: "Otevřená registrace", text: "Zbylá místa rozdáme podle pořadí přihlášení." },
];

export default function Summit() {
  return (
    <>
      <PageHero
        tone="ink"
        title="I4F Summit 2027"
        lead="Jeden den, 300 studentů a 20 lidí z vedení bank, fondů a velkých firem. Ptáš se ty."
      >
        <SummitFacts />
        <a href="#novinky" className="btn btn-main mt-6">
          Dát mi vědět o registraci
        </a>
      </PageHero>

      <section className="wrap py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="h2">Program</h2>
            <p className="mt-5">
              Zveme hlavně třeťáky a čtvrťáky ze středních škol a vysokoškoláky. Deváťáci mají vlastní Junior
              zónu s hrou.
            </p>
            <p className="small mt-4 text-muted">
              Je to návrh. Časy a jména hostů potvrdíme, než otevřeme registraci.
            </p>
          </div>
          {/* Výška řádku odpovídá délce bloku. */}
          <ol>
            {PROGRAM.map((b) => (
              <li
                key={b.from}
                style={{ minHeight: `${(b.to - b.from) * 1.7}px` }}
                className={`mb-1 flex gap-4 px-4 py-3 md:gap-8 md:px-6 ${b.highlight ? "bg-orange" : "bg-mist"}`}
              >
                <time className="tight tnum w-16 shrink-0 text-2xl leading-tight">{clock(b.from)}</time>
                <div>
                  <h3 className="text-2xl leading-tight">{b.title}</h3>
                  {b.detail && <p className="mt-0.5">{b.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-pink">
        <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="h2">Čtyři cesty dovnitř</h2>
          <dl className="grid gap-8 sm:grid-cols-2">
            {WAYS.map((w) => (
              <div key={w.title}>
                <dt className="h3 tight">{w.title}</dt>
                <dd className="mt-2">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="h2">Než přijedeš</h2>
        <ul className="lead max-w-prose space-y-4">
          <li>Partneři na Summitu nesmějí nic prodávat ani sbírat kontakty.</li>
          <li>Jestli ti ještě není 18, přijeď se školou, nebo přines souhlas rodičů.</li>
          <li>Bude se fotit. Při registraci zaškrtneš, jestli na fotkách chceš být.</li>
        </ul>
      </section>

      <Newsletter />
    </>
  );
}
