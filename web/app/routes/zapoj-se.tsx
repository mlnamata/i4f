import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { ROLES } from "../content/roles";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.zapojSe);

export default function Join() {
  return (
    <>
      <PageHero
        tone="orange"
        title="Dělej I4F s námi"
        lead="Hledáme lidi do škol, za řečnický pult i do zákulisí Summitu. Vyber si podle toho, kolik máš času."
      >
        <a href="#prihlaska" className="btn btn-main">
          Vyplnit přihlášku
        </a>
      </PageHero>
      <section className="wrap py-14 md:py-20">
        <ul>
          {ROLES.map((r) => (
            <li
              key={r.key}
              className="grid gap-x-10 gap-y-2 border-t-2 border-ink py-7 md:grid-cols-[4fr_3fr_5fr] md:items-baseline"
            >
              <h2 className="h3">{r.title}</h2>
              <p className="font-bold">{r.time}</p>
              <p>
                {r.what} {r.gain}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section id="prihlaska" className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <h2 className="h2">Přihláška</h2>
          <div className="mt-8 max-w-3xl">
            <Form
              form="volunteer"
              submit="Odeslat přihlášku"
              consent={CONSENTS.volunteer}
              success="Přihlášku máme. Napíšeme ti e-mail s dalším krokem."
              fields={[
                { name: "full_name", label: "Jméno", autoComplete: "name" },
                { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
                {
                  name: "role",
                  label: "Role",
                  type: "select",
                  options: ROLES.map((r) => ({ value: r.key, label: r.title })),
                },
                { name: "school", label: "Škola", optional: true },
                { name: "grade", label: "Ročník", optional: true },
                {
                  name: "is_adult",
                  label: "Je ti 18 nebo víc?",
                  type: "radio",
                  options: [
                    { value: "ano", label: "Ano" },
                    { value: "ne", label: "Ne" },
                  ],
                },
                {
                  name: "motivation",
                  label: "Proč tě to zajímá",
                  type: "textarea",
                  optional: true,
                  hint: "Stačí dvě věty.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
