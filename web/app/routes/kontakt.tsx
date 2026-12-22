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

export default function Contact() {
  return (
    <>
      <PageHero tone="orange" title="Napište nám" />
      <section className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <Form
          form="contact"
          submit="Odeslat zprávu"
          success="Zpráva dorazila. Odpovíme na e-mail, který jste zadali."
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
            <p className="mt-2">Logo si můžete stáhnout ve vektorech.</p>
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
