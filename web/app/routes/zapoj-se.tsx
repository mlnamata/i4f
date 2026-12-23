import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { ROLES } from "../content/roles";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.zapojSe);

const CARD_TONES = ["bg-yellow", "bg-pink", "bg-orange", "on-dark bg-ink text-paper"];

export default function Join() {
  return (
    <>
      <PageHero
        tone="green"
        title={
          <>
            Přidej se, <mark>zaučíme tě</mark>
          </>
        }
        lead="Nemusíš umět finance. Stačí, že ti vadí, jak málo se o nich mluví, a že přijdeš, když řekneš, že přijdeš."
        art={<Badge />}
      >
        <a href="#prihlaska" className="btn btn-main">
          Vyplnit přihlášku
        </a>
      </PageHero>
      <section className="wrap sec">
        <h2 className="h2">Vyber si podle času</h2>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {ROLES.map((r, i) => (
            <li key={r.key} className={`flex flex-col justify-between gap-8 p-6 md:p-8 ${CARD_TONES[i]}`}>
              <div>
                <h3 className="text-4xl leading-none md:text-5xl">{r.title}</h3>
                <p className="lead mt-3">{r.what}</p>
              </div>
              <dl className="grid gap-x-8 gap-y-3 border-t-2 border-current pt-4 sm:grid-cols-[2fr_3fr]">
                <div>
                  <dt className="small">Kolik času</dt>
                  <dd className="font-bold">{r.time}</dd>
                </div>
                <div>
                  <dt className="small">Co z toho</dt>
                  <dd className="font-bold">{r.gain}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
      <section id="prihlaska" className="bg-mist">
        <div className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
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

/** Jmenovka na šňůrce s prázdným místem na jméno. */
function Badge() {
  return (
    <div aria-hidden className="mx-auto hidden w-64 rotate-3 lg:-mt-24 lg:block">
      <div className="mx-auto h-28 w-5 bg-yellow" />
      <div className="mx-auto h-5 w-14 rounded-t-lg bg-ink" />
      <div className="bg-paper px-6 pb-7 pt-5 text-ink">
        <img src="/brand/i4f-tmava.svg" alt="" width={65} height={44} className="h-10 w-auto" />
        <p className="tight mt-8 text-5xl uppercase leading-none">Tvoje jméno</p>
        <p className="mt-3 bg-yellow px-2 py-1 text-lg font-bold">Tým 2027</p>
      </div>
    </div>
  );
}
