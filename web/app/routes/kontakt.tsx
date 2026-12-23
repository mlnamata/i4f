import { Link } from "react-router";
import { Form } from "../components/Form";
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
    to: "/skoly#objednavka",
    title: "Chcete workshop?",
    text: "Objednávka má vlastní formulář, vyřídíme ji rychleji.",
  },
  { to: "/partneri#schuzka", title: "Jste z firmy?", text: "Navrhneme schůzku a pošleme nabídku." },
  { to: "/zapoj-se#prihlaska", title: "Chceš do týmu?", text: "Vyplň přihlášku, stačí dvě minuty." },
];

const LOGOS = [
  ["na světlé pozadí", "/brand/i4f-plna-tmava.svg"],
  ["na tmavé pozadí", "/brand/i4f-plna-svetla.svg"],
  ["jednobarevné", "/brand/i4f-plna-jednobarevna.svg"],
];

export default function Contact() {
  return (
    <>
      <PageHero
        tone="yellow"
        title={
          <>
            Napište <mark>nám</mark>
          </>
        }
        lead="Čteme všechno a odpovídáme do pěti pracovních dnů. Studenti, tykejte nám."
        art={<Envelope />}
      />
      <section className="wrap sec grid gap-14 lg:grid-cols-[7fr_4fr] lg:gap-20">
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
          <ul className="space-y-6">
            {SHORTCUTS.map((s) => (
              <li key={s.to} className="border-t-2 border-ink pt-4">
                <Link to={s.to} className="group block">
                  <span className="h3 tight block uppercase decoration-4 underline-offset-4 group-hover:underline">
                    {s.title}
                  </span>
                  <span className="mt-1 block">{s.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div id="media" className="border-t-2 border-ink pt-4">
            <h2 className="h3">Pro média</h2>
            <p className="mt-2">Logo ve vektorech a pravidla, jak ho použít.</p>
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
    </>
  );
}

function Envelope() {
  return (
    <div
      aria-hidden
      className="mx-auto hidden w-full max-w-md -rotate-2 border-4 border-ink bg-paper p-6 lg:block"
    >
      <div className="flex items-start justify-between">
        <p className="text-lg leading-snug">
          Od:
          <br />
          <strong>kohokoli</strong>
        </p>
        <div className="flex h-24 w-20 items-center justify-center border-4 border-dashed border-ink bg-green">
          <img src="/brand/i4f-svetla.svg" alt="" width={65} height={44} className="w-14" />
        </div>
      </div>
      <p className="tight ml-auto mt-10 w-2/3 border-b-4 border-ink pb-1 text-4xl uppercase">Invest4Future</p>
      <p className="ml-auto mt-3 w-2/3 border-b-4 border-ink pb-1 text-xl">Česko</p>
    </div>
  );
}
