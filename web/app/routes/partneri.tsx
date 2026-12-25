import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.partneri);

const GAINS = [
  {
    vec: "hodiny",
    title: "Mluvíte s nimi ve správnou chvíli",
    text: "Třeťáci, čtvrťáci a vysokoškoláci zrovna řeší první účet, první smlouvu a první práci. Na Summitu jich čekáme 300.",
  },
  {
    vec: "mikina",
    title: "Poznáte lidi, které byste chtěli do týmu",
    text: "Finalisté I4F Challenge řeší vaše zadání a obhajují ho před vámi. Stáže a brigády nabídnete v kariérní zóně.",
  },
  {
    vec: "tiskarna",
    title: "Máte co ukázat ve zprávě o udržitelnosti",
    text: "Po akci dostanete počty studentů, škol a výsledky testu před workshopem a po něm. Žádné odhady dojmů.",
  },
] as const;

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
        title="Sedněte si s nimi k jednomu stolu"
        lead="Než si vyberou banku a zaměstnavatele. I4F učí studenty zacházet s penězi a propojuje je s lidmi, kteří o penězích rozhodují. Připravujeme první ročník a hledáme firmy, které u něj chtějí být od začátku."
        vec="stul"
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

      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Co z toho budete mít</h2>
        <Zed cols={3}>
          {GAINS.map((g) => (
            <Dlazdice key={g.title} vec={g.vec} title={g.title}>
              {g.text}
            </Dlazdice>
          ))}
        </Zed>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Čtyři způsoby, jak pomoct</h2>
        <ul className="mt-10 grid gap-2 md:grid-cols-2">
          {PACKAGES.map((p) => (
            <li key={p.title} className="flex flex-col bg-mark p-5 md:p-8">
              <h3 className="huge text-5xl uppercase !leading-[0.95] md:text-6xl">{p.title}</h3>
              <p className="mt-1 text-lg">{p.count}</p>
              <p className="mt-6 text-lg leading-snug">
                <strong>Dáte</strong> {p.gives}.
              </p>
              <p className="mt-3 text-lg leading-snug">
                <strong>Dostanete:</strong> {p.gets}
              </p>
            </li>
          ))}
        </ul>
        <p className="lead mt-6 max-w-prose">
          Ceny vám pošleme spolu s nabídkou na jednu stranu. Každou platbu uvidíte na transparentním účtu
          spolku.
        </p>
      </section>

      <section>
        <div className="wrap grid gap-x-16 gap-y-4 pb-10 md:pb-14 lg:grid-cols-2 lg:items-end">
          <h2 className="h2">Pravidla řekneme rovnou</h2>
          <div>
            <p className="lead">
              Díky nim nás školy pustí do tříd a studenti nám věří. Podepisuje je každý partner.
            </p>
            <a
              href="/materialy/eticky-kodex.pdf"
              className="link inline-flex min-h-11 items-center text-lg font-bold"
            >
              Etický kodex (PDF)
            </a>
          </div>
        </div>
        <div className="grid md:grid-cols-2">
          {[true, false].map((ok) => (
            <div key={String(ok)} className={ok ? "bg-reserve text-paper" : "bg-fun text-ink"}>
              <div
                className={`px-4 py-10 md:px-8 md:py-16 ${ok ? "xl:pl-[max(2rem,calc((100vw-1320px)/2+2rem))]" : ""}`}
              >
                <h3 className="huge text-[clamp(5rem,11vw,10rem)] uppercase">{ok ? "Ano" : "Ne"}</h3>
                <ul className="lead mt-6 max-w-lg space-y-4">
                  {RULES.filter((r) => r.ok === ok).map((r) => (
                    <li key={r.text}>{r.text}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="schuzka" className="bg-mark">
        <div className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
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
