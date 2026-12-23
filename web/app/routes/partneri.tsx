import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.partneri);

const GAINS = [
  {
    title: "Mluvíte s nimi ve správnou chvíli",
    text: "Třeťáci, čtvrťáci a vysokoškoláci zrovna řeší první účet, první smlouvu a první práci. Na Summitu jich čekáme 300.",
  },
  {
    title: "Poznáte lidi, které byste chtěli do týmu",
    text: "Finalisté I4F Challenge řeší vaše zadání a obhajují ho před vámi. Stáže a brigády nabídnete v kariérní zóně.",
  },
  {
    title: "Máte co ukázat ve zprávě o udržitelnosti",
    text: "Po akci dostanete počty studentů, škol a výsledky testu před workshopem a po něm. Žádné odhady dojmů.",
  },
];

const PACKAGES = [
  {
    title: "Generální partner",
    count: "jedno místo",
    gives: "peníze, řečníka a tři mentory",
    gets: "Zahajuje Summit, zadává soutěž I4F Challenge a sedí v porotě. Logo je na všech materiálech, v kariérní zóně má stánek.",
  },
  {
    title: "Partner",
    count: "tři až pět míst",
    gives: "peníze a dva mentory",
    gets: "Místo v panelu nebo vlastní workshop, stánek v kariérní zóně, logo na webu a na Summitu.",
  },
  {
    title: "Partner mentor",
    count: "bez omezení",
    gives: "tři hodiny času lidí z vedení",
    gets: "Sedne si se studenty k jednomu stolu. Uvedeme ho jménem na webu a v programu.",
  },
  {
    title: "Věcný a mediální partner",
    count: "bez omezení",
    gives: "sál, jídlo, tisk nebo prostor v médiích",
    gets: "Poděkování na pódiu a logo podle hodnoty plnění.",
  },
];

const RULES = [
  { ok: true, text: "Stáž, brigádu nebo zadání do soutěže nabídnout můžete." },
  { ok: true, text: "Obsah workshopů a hry můžete připomínkovat. Rozhoduje odborný garant." },
  { ok: false, text: "Na našich akcích neprodáváte finanční produkty." },
  { ok: false, text: "Nesbíráte kontakty na studenty a my vám je nepředáme." },
  { ok: false, text: "Exkluzivitu na celý obor nedáváme. Banky budou vždycky aspoň dvě." },
];

export default function Partners() {
  return (
    <>
      <PageHero
        tone="ink"
        title={
          <>
            Sedněte si s nimi <mark>k jednomu stolu</mark>
          </>
        }
        lead="Než si vyberou banku a zaměstnavatele. I4F učí studenty zacházet s penězi a propojuje je s lidmi, kteří o penězích rozhodují. Připravujeme první ročník a hledáme firmy, které u něj chtějí být od začátku."
        art={<Contract />}
      >
        <a href="#schuzka" className="btn btn-main">
          Domluvit schůzku
        </a>
        {site.onePager && (
          <a href={site.onePager} className="link inline-flex min-h-11 items-center text-lg font-bold">
            Nabídka na jednu stranu (PDF)
          </a>
        )}
      </PageHero>

      <section className="wrap sec">
        <h2 className="h2 max-w-3xl">Co z toho budete mít</h2>
        <div className="mt-10 space-y-10">
          {GAINS.map((g) => (
            <div
              key={g.title}
              className="grid gap-x-14 gap-y-2 border-t-4 border-ink pt-5 lg:grid-cols-[6fr_6fr]"
            >
              <h3 className="text-[2rem] leading-none md:text-5xl">{g.title}</h3>
              <p className="lead">{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap sec">
          <h2 className="h2">Čtyři způsoby, jak pomoct</h2>
          <ul className="bars mt-8 border-2 border-ink bg-paper">
            {PACKAGES.map((p) => (
              <li
                key={p.title}
                className="grid gap-x-10 gap-y-3 px-4 py-6 md:grid-cols-[4fr_3fr_6fr] md:px-7"
              >
                <div>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.count}</p>
                </div>
                <p>
                  <strong className="block">Dáte</strong>
                  {p.gives}
                </p>
                <p>
                  <strong className="block">Dostanete</strong>
                  {p.gets}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-prose">
            Ceny vám pošleme spolu s nabídkou na jednu stranu. Každou platbu uvidíte na transparentním účtu
            spolku.
          </p>
        </div>
      </section>

      <section className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="h2">Pravidla řekneme rovnou</h2>
          <p className="lead mt-5">
            Díky nim nás školy pustí do tříd a studenti nám věří. Podepisuje je každý partner.
          </p>
          <a
            href="/materialy/eticky-kodex.pdf"
            className="link mt-5 inline-flex min-h-11 items-center text-lg font-bold"
          >
            Etický kodex (PDF)
          </a>
        </div>
        <ul className="space-y-4">
          {RULES.map((r) => (
            <li key={r.text} className="flex items-baseline gap-5 text-xl leading-snug">
              <span
                className={`tight w-14 shrink-0 text-2xl uppercase ${r.ok ? "text-green" : "text-error"}`}
              >
                {r.ok ? "Ano" : "Ne"}
              </span>
              {r.text}
            </li>
          ))}
        </ul>
      </section>

      <section id="schuzka" className="on-yellow bg-yellow">
        <div className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 className="h2">Dvacet minut vám řekne víc než prezentace</h2>
            <p className="lead mt-5">
              Osobně nebo online. Předem pošleme nabídku i s cenami, ať víte, o čem mluvíme.
            </p>
          </div>
          <Form
            polite
            form="partner"
            submit="Odeslat poptávku"
            consent={CONSENTS.partner}
            success={{
              title: "Poptávku máme",
              next: [
                "Do pěti pracovních dnů pošleme návrh termínu a nabídku s cenami.",
                "Na schůzce projdeme, co vám dává smysl.",
                "Co si domluvíme, dostanete druhý den písemně.",
              ],
            }}
            fields={[
              { name: "company", label: "Firma", autoComplete: "organization" },
              { name: "contact_name", label: "Jméno", autoComplete: "name" },
              { name: "position", label: "Pozice", optional: true, autoComplete: "organization-title" },
              { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
              { name: "phone", label: "Telefon", type: "tel", optional: true, autoComplete: "tel" },
              {
                name: "interest",
                label: "Co vás zajímá",
                type: "select",
                options: [
                  { value: "financni", label: "Finanční partnerství" },
                  { value: "lidr_mentoring", label: "Čas lidí z vedení" },
                  { value: "vecne_plneni", label: "Sál, jídlo, tisk nebo technika" },
                  { value: "media", label: "Mediální partnerství" },
                  { value: "jine", label: "Něco jiného" },
                ],
              },
              { name: "message", label: "Zpráva", type: "textarea", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}

/** Partnerská smlouva s jednou zvýrazněnou větou a volným místem na podpis. */
function Contract() {
  return (
    <div aria-hidden className="mx-auto w-full max-w-sm -rotate-2 bg-paper p-6 text-lg text-ink sm:p-8">
      <p className="tight text-3xl uppercase leading-none">Smlouva o partnerství</p>
      <p className="mt-5 leading-snug">
        Partner na akcích I4F <mark className="font-bold">nic neprodává</mark> a nesbírá kontakty na studenty.
      </p>
      <p className="mt-3 leading-snug">
        I4F partnerovi <mark className="font-bold">doloží</mark>, kolika studentům pomohl.
      </p>
      <div className="mt-14 grid grid-cols-2 gap-6">
        <span className="relative border-t-2 border-ink pt-1">
          <svg viewBox="0 0 120 50" className="absolute -top-12 left-0 w-28 fill-none stroke-green">
            <path
              strokeWidth="4"
              strokeLinecap="round"
              d="M5 38C18 2 32 4 27 30s18 8 26-8 7 26 18 8 10 18 20 2 17 6 26-10"
            />
          </svg>
          za I4F
        </span>
        <span className="border-t-2 border-ink pt-1">vaše firma</span>
      </div>
    </div>
  );
}
