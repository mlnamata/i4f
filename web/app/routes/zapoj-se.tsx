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
      <PageHero title="Dělej I4F s námi" lead="Vyber si roli podle toho, kolik máš času.">
        <a href="#prihlaska" className="btn btn-lime">
          Chci se zapojit
        </a>
      </PageHero>
      <section className="wrap section">
        <ul className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {ROLES.map((r) => (
            <li key={r.key}>
              <h2 className="h3">{r.title}</h2>
              <p className="mt-2">{r.what}</p>
              <dl className="mt-4 grid grid-cols-[6rem_1fr] gap-y-2 border-t border-border pt-4 text-base">
                <dt className="text-muted">Čas</dt>
                <dd>{r.time}</dd>
                <dt className="text-muted">Co získáš</dt>
                <dd>{r.gain}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </section>
      <section id="prihlaska" className="border-t border-border bg-surface">
        <div className="wrap section">
          <h2 className="h2">Přihláška</h2>
          <div className="mt-8 max-w-3xl">
            <Form
              form="volunteer"
              submit="Odeslat přihlášku"
              consent={CONSENTS.volunteer}
              success="Díky, máme to. Ozveme se e-mailem, co bude dál."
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
