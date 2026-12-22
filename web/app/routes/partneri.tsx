import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.partneri);

const PACKAGES = [
  {
    title: "Generální partner",
    count: "jedno místo",
    gets: "Zahajuje Summit, zadává soutěž I4F Challenge a sedí v porotě. Logo je na všech materiálech, v kariérní zóně má stánek.",
  },
  {
    title: "Partner",
    count: "tři až pět míst",
    gets: "Místo v panelu nebo vlastní workshop, stánek v kariérní zóně, logo na webu a na Summitu.",
  },
  {
    title: "Partner mentor",
    count: "bez omezení",
    gets: "Místo peněz dává čas lidí z vedení, asi tři hodiny na Summitu. Uvedeme ho na webu a potká nejlepší studenty.",
  },
  {
    title: "Věcný a mediální partner",
    count: "bez omezení",
    gets: "Půjčí sál, zajistí jídlo, tisk nebo prostor v médiích. Poděkujeme na pódiu a logo umístíme podle hodnoty plnění.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHero
        tone="orange"
        title="Potkejte studenty dřív, než si vyberou banku a práci"
        lead="Třeťáci, čtvrťáci a vysokoškoláci právě teď řeší první účet, první smlouvu a první nájem. I4F vás s nimi posadí k jednomu stolu."
      >
        <a href="#schuzka" className="btn btn-main">
          Domluvit schůzku
        </a>
        {site.onePager && (
          <a href={site.onePager} className="link mt-3 flex min-h-11 items-center font-bold">
            Nabídka na jednu stranu (PDF)
          </a>
        )}
      </PageHero>

      <section className="wrap py-14 md:py-20">
        <h2 className="h2">Čtyři způsoby, jak se zapojit</h2>
        <ul className="mt-8">
          {PACKAGES.map((p) => (
            <li
              key={p.title}
              className="grid gap-x-10 gap-y-1 border-t-2 border-ink py-6 md:grid-cols-[4fr_2fr_6fr] md:items-baseline"
            >
              <h3 className="h3">{p.title}</h3>
              <p>{p.count}</p>
              <p>{p.gets}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-ink text-paper">
        <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 className="h2">Co od partnerů chceme podepsat</h2>
          <div className="lead max-w-prose space-y-4">
            <p>Na našich akcích neprodáváte finanční produkty a nesbíráte kontakty na studenty.</p>
            <p>Obsah workshopů a hry můžete připomínkovat. Schvaluje ho odborný garant.</p>
            <p>Z každého oboru zveme víc firem, exkluzivitu na celý obor nedáváme.</p>
            <p>
              Díky těmhle pravidlům nás školy pustí do tříd. Po akci od nás dostanete zprávu s počty studentů
              a s výsledky testu před workshopem a po něm.
            </p>
          </div>
        </div>
      </section>

      <section id="schuzka" className="wrap py-14 md:py-20">
        <h2 className="h2">Domluvit schůzku</h2>
        {!site.onePager && (
          <p className="mt-4 max-w-prose">
            Navrhneme termín a předem pošleme nabídku na jednu stranu i s cenami.
          </p>
        )}
        <div className="mt-8 max-w-3xl">
          <Form
            form="partner"
            submit="Odeslat poptávku"
            consent={CONSENTS.partner}
            success="Poptávku máme. Do pěti pracovních dnů pošleme návrh termínu."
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
                  { value: "lidr_mentoring", label: "Lídr a mentoring" },
                  { value: "vecne_plneni", label: "Věcné plnění" },
                  { value: "media", label: "Média" },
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
