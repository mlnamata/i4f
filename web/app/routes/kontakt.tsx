import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.kontakt);

const CONTACTS = [
  { label: "Obecně", email: site.email },
  { label: "Školy a workshopy", email: site.schoolsEmail },
  { label: "Partneři a média", email: site.partnersEmail },
].filter((c) => c.email);

export default function Contact() {
  return (
    <>
      <PageHero title="Napište nám" lead="Školy, partneři, média i studenti." />
      <section className="wrap section grid gap-14 lg:grid-cols-[2fr_1fr]">
        <Form
          form="contact"
          submit="Odeslat zprávu"
          success="Děkujeme, zpráva dorazila. Odpovíme na zadaný e-mail."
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
                { value: "hra", label: "Minihra" },
                { value: "jine", label: "Něco jiného" },
              ],
            },
            { name: "message", label: "Zpráva", type: "textarea" },
          ]}
        />
        <div className="space-y-10">
          {CONTACTS.length > 0 && (
            <dl className="space-y-4">
              {CONTACTS.map((c) => (
                <div key={c.label}>
                  <dt className="small text-muted">{c.label}</dt>
                  <dd>
                    <a href={`mailto:${c.email}`} className="link">
                      {c.email}
                    </a>
                  </dd>
                </div>
              ))}
              {site.phone && (
                <div>
                  <dt className="small text-muted">Telefon</dt>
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
            <h2 className="h3">Pro média</h2>
            <p className="mt-2">Logo v křivkách ke stažení:</p>
            <ul className="mt-2">
              {[
                ["na světlé pozadí", "/brand/i4f-plna-tmava.svg"],
                ["na tmavé pozadí", "/brand/i4f-plna-svetla.svg"],
                ["jednobarevné", "/brand/i4f-plna-jednobarevna.svg"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} download className="link inline-flex min-h-11 items-center">
                    Logo {label} (SVG)
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
