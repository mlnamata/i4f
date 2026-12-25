import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { PLOCHA, type Tone } from "../../design/veci";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { ROLES } from "../content/roles";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.zapojSe);

const TONES: Tone[] = ["modra", "oranzova", "zelena", "ruzova"];

export default function Join() {
  return (
    <>
      <PageHero
        title="Přidej se, zaučíme tě"
        lead="Nemusíš umět finance. Stačí, že ti vadí, jak málo se o nich mluví, a že přijdeš, když řekneš, že přijdeš."
        vec="mikina"
      >
        <a href="#prihlaska" className="btn btn-main">
          Vyplnit přihlášku
        </a>
      </PageHero>
      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Vyber si podle času</h2>
        <ul className="grid md:grid-cols-2">
          {ROLES.map((r, i) => (
            <li
              key={r.key}
              className={`flex flex-col gap-6 px-4 py-10 md:px-10 md:py-14 ${PLOCHA[TONES[i]]}`}
            >
              <div>
                <h3 className="huge text-[clamp(3.25rem,6.2vw,6.25rem)] uppercase !leading-[0.92]">
                  {r.title}
                </h3>
                <p className="lead mt-4 max-w-lg">{r.what}</p>
              </div>
              <p className="tight mt-auto text-3xl leading-tight">{r.time}</p>
              <p className="max-w-lg text-lg">{r.gain}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="prihlaska" className="bg-mark">
        <div className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="h2">Přihláška</h2>
            <p className="lead mt-5">
              Zabere dvě minuty. Příručku pro svoji roli si můžeš stáhnout předem, ať víš, do čeho jdeš.
            </p>
            <a
              href="/ke-stazeni#tym"
              className="link mt-4 inline-flex min-h-11 items-center text-lg font-bold"
            >
              Příručky pro tým
            </a>
          </div>
          <Form
            form="volunteer"
            submit="Odeslat přihlášku"
            consent={CONSENTS.volunteer}
            success={{
              title: "Máme tě v seznamu",
              next: [
                "Do týdne ti napíšeme e-mail.",
                "Dáme si čtvrt hodiny online, ať víme, co tě baví.",
                "Pak dostaneš příručku a první malý úkol.",
              ],
            }}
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
      </section>
    </>
  );
}
