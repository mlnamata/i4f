import { Newsletter } from "../components/Newsletter";
import { PageHero } from "../components/PageHero";
import { Countdown, SummitFacts } from "../components/SummitFacts";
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
  { title: "Přes ligu minihry", text: "Nejlepší třídy mají místo jisté." },
  { title: "Přes I4F Challenge", text: "Finalisté prezentují přímo na Summitu." },
  { title: "Otevřená registrace", text: "Zbylá místa, dokud jsou." },
];

export default function Summit() {
  return (
    <>
      <PageHero title="I4F Summit 2027" lead="Den, kdy se zeptáš lidí, kteří o penězích opravdu rozhodují.">
        <SummitFacts />
        <Countdown />
        <a href="#novinky" className="btn btn-lime mt-8">
          Chci vědět první
        </a>
      </PageHero>

      <section className="wrap section">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="h2">Co tě čeká</h2>
            <p className="mt-5">
              Den je pro studenty 3. a 4. ročníků SŠ a pro vysokoškoláky. Pro deváťáky je připravená
              Junior zóna.
            </p>
            <p className="small mt-4 text-muted">
              Návrh programu. Časy a jména lídrů potvrdíme před registrací.
            </p>
          </div>
          {/* Výška řádku odpovídá délce bloku. */}
          <ol>
            {PROGRAM.map((b) => (
              <li
                key={b.from}
                style={{ minHeight: `${(b.to - b.from) * 1.7}px` }}
                className={`mb-0.5 flex gap-4 border-l-[12px] py-3 pl-4 pr-4 md:gap-8 ${b.highlight ? "border-ink bg-lime" : "border-border bg-surface"}`}
              >
                <time className="tnum w-14 shrink-0 font-display text-lg font-bold">{clock(b.from)}</time>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug md:text-xl">{b.title}</h3>
                  {b.detail && <p className="text-base">{b.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="h2">Jak se dostat na Summit</h2>
          <dl className="grid gap-8 sm:grid-cols-2">
            {WAYS.map((w) => (
              <div key={w.title}>
                <dt className="h3">{w.title}</dt>
                <dd className="mt-2">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Pravidla</h2>
        <ul className="mt-6 max-w-prose list-disc space-y-3 pl-5">
          <li>Na Summitu nikdo nic neprodává.</li>
          <li>Pokud ti ještě není 18, přijeď se školou, nebo potřebujeme souhlas rodičů.</li>
          <li>Na akci se fotí. Při registraci si vybereš, jestli s tím souhlasíš.</li>
        </ul>
      </section>

      <Newsletter title="Dej vědět, až se otevře registrace" />
    </>
  );
}
