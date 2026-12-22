import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.partneri);

const WHY = [
  {
    title: "Generace, ke které se jinak nedostanete",
    text: "3. a 4. ročníky SŠ a vysokoškoláci, ve škole, ne v reklamě.",
  },
  {
    title: "Studenti pro studenty",
    text: "Mluvíme jejich jazykem a nepůsobíme jako marketing.",
  },
  {
    title: "Měřitelný dopad",
    text: "Znalostní test před workshopem a po něm, počty studentů, škol a her.",
  },
];

const PACKAGES = [
  {
    title: "Generální partner",
    count: "jeden",
    gets: "Logo na všech materiálech, keynote, zadání I4F Challenge a místo v porotě, stánek v kariérní zóně.",
  },
  {
    title: "Partner",
    count: "tři až pět",
    gets: "Logo na webu a Summitu, místo v panelu nebo vlastní workshop, stánek v kariérní zóně.",
  },
  {
    title: "Partner mentor",
    count: "bez limitu",
    gets: "Čas vašich lídrů místo peněz. Uvedení na webu a setkání s nejlepšími studenty.",
  },
  {
    title: "Věcný a mediální partner",
    count: "bez limitu",
    gets: "Prostory, catering, tisk nebo mediální prostor. Logo podle hodnoty plnění a poděkování na pódiu.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHero
        title="Buďte u toho, když se rozhoduje"
        lead="Studenti si právě vybírají první banku, obor a zaměstnavatele. Pomozte jim rozhodovat se dobře."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#schuzka" className="btn btn-lime">
            Domluvit schůzku
          </a>
          {site.onePager && (
            <a href={site.onePager} className="btn btn-outline">
              Stáhnout one-pager (PDF)
            </a>
          )}
        </div>
      </PageHero>

      <section className="wrap section">
        <h2 className="h2">Proč I4F</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {WHY.map((w) => (
            <li key={w.title}>
              <h3 className="h3">{w.title}</h3>
              <p className="mt-2">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section">
          <h2 className="h2">Jak se zapojit</h2>
          <p className="mt-4 max-w-prose">
            Pomůže finanční podpora, čas lídrů na keynote, panel a speed-mentoring, mentoři, zadání do
            soutěže I4F Challenge, prostory nebo catering.
          </p>
          <ul className="mt-8 border-t border-border">
            {PACKAGES.map((p) => (
              <li
                key={p.title}
                className="grid gap-x-8 gap-y-1 border-b border-border py-6 md:grid-cols-[2fr_1fr_3fr] md:items-baseline"
              >
                <h3 className="h3">{p.title}</h3>
                <p className="text-muted">{p.count}</p>
                <p>{p.gets}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-primary-hover text-white">
        <div className="wrap section grid gap-8 lg:grid-cols-[1fr_2fr]">
          <h2 className="h2">Etický kodex</h2>
          <ul className="max-w-prose space-y-4 md:text-xl">
            <li>Na akcích I4F partneři neprodávají finanční produkty a nesbírají kontakty na studenty.</li>
            <li>Obsah je nezávislý: můžete ho připomínkovat, ne schvalovat.</li>
            <li>Žádný partner nemá exkluzivitu na celý obor.</li>
          </ul>
        </div>
      </section>

      <section id="schuzka" className="wrap section">
        <h2 className="h2">Domluvit schůzku</h2>
        {!site.onePager && (
          <p className="mt-4 max-w-prose">
            Ozveme se s návrhem termínu a pošleme jednostránkovou nabídku včetně cen balíčků.
          </p>
        )}
        <div className="mt-8 max-w-3xl">
          <Form
            form="partner"
            submit="Odeslat poptávku"
            consent={CONSENTS.partner}
            success="Děkujeme. Ozveme se do 5 pracovních dnů s návrhem termínu."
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
