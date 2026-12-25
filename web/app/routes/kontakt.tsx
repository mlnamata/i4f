import { Form } from "../components/Form";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.kontakt);

const CONTACTS = [
  { label: "Obecné dotazy", email: site.email },
  { label: "Školy a workshopy", email: site.schoolsEmail },
  { label: "Partneři a média", email: site.partnersEmail },
].filter((c) => c.email);

const SHORTCUTS = [
  {
    vec: "lavice",
    to: "/skoly#objednavka",
    title: "Chcete workshop?",
    text: "Objednávka má vlastní formulář, vyřídíme ji rychleji.",
  },
  {
    vec: "stul",
    to: "/partneri#schuzka",
    title: "Jste z firmy?",
    text: "Navrhneme schůzku a pošleme nabídku.",
  },
  {
    vec: "mikina",
    to: "/zapoj-se#prihlaska",
    title: "Chceš do týmu?",
    text: "Vyplň přihlášku, stačí dvě minuty.",
  },
] as const;

const LOGOS = [
  ["na světlé pozadí", "/brand/i4f-plna-tmava.svg"],
  ["na tmavé pozadí", "/brand/i4f-plna-svetla.svg"],
  ["jednobarevné", "/brand/i4f-plna-jednobarevna.svg"],
];

export default function Contact() {
  return (
    <>
      <PageHero
        vec="telefon"
        title="Napište nám"
        lead="Čteme všechno a odpovídáme do pěti pracovních dnů. Studenti, tykejte nám."
      />
      <section className="wrap sec grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <Form
          polite
          form="contact"
          submit="Odeslat zprávu"
          success={{
            title: "Zpráva dorazila",
            next: [
              "Přečte ji člověk, ne robot.",
              "Odpovíme do pěti pracovních dnů na e-mail, který jste zadali.",
            ],
          }}
          fields={[
            { name: "full_name", label: "Jméno", autoComplete: "name" },
            { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
            {
              name: "topic",
              label: "Téma",
              type: "select",
              wide: true,
              options: [
                { value: "skoly", label: "Workshopy a školy" },
                { value: "partneri", label: "Partnerství" },
                { value: "media", label: "Média" },
                { value: "hra", label: "Hra a lekce" },
                { value: "jine", label: "Něco jiného" },
              ],
            },
            { name: "message", label: "Zpráva", type: "textarea" },
          ]}
        />
        <div className="space-y-12">
          {CONTACTS.length > 0 && (
            <dl className="space-y-4">
              {CONTACTS.map((c) => (
                <div key={c.label}>
                  <dt className="font-bold">{c.label}</dt>
                  <dd>
                    <a href={`mailto:${c.email}`} className="link">
                      {c.email}
                    </a>
                  </dd>
                </div>
              ))}
              {site.phone && (
                <div>
                  <dt className="font-bold">Telefon</dt>
                  <dd>
                    <a href={`tel:${site.phone.replaceAll(" ", "")}`} className="link">
                      {site.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}
          <div id="media">
            <h2 className="h2">Pro média</h2>
            <p className="lead mt-3">Logo ve vektorech a pravidla, jak ho použít.</p>
            <ul className="mt-2">
              {LOGOS.map(([label, href]) => (
                <li key={href}>
                  <a href={href} download className="link inline-flex min-h-11 items-center">
                    Logo {label} (SVG)
                  </a>
                </li>
              ))}
              <li>
                <a href="/materialy/design-manual.pdf" className="link inline-flex min-h-11 items-center">
                  Design manuál (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <nav aria-label="Rychlejší cesty">
        <Zed cols={3}>
          {SHORTCUTS.map((s) => (
            <Dlazdice key={s.to} vec={s.vec} to={s.to} title={s.title} as="span">
              {s.text}
            </Dlazdice>
          ))}
        </Zed>
      </nav>
    </>
  );
}
