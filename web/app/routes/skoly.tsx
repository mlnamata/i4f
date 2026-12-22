import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { GRADES } from "../../supabase/functions/_shared/options";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { MODULES } from "../content/modules";
import { PAGES } from "../content/pages";
import { LESSON_PLAN } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.skoly);

const STEPS = [
  "Vyplníte objednávku a vyberete modul.",
  "Ozveme se do 5 pracovních dnů a domluvíme termín.",
  "Přijde proškolený student-lektor, často s hostem z praxe.",
  "Žáci si na konci zahrají minihru a vyplní krátký test. Výsledky třídy vám pošleme.",
];

const ZS = { ano: "ano", základ: "základ", ne: "ne" };

export default function Schools() {
  return (
    <>
      <PageHero
        title="Workshopy financí zdarma"
        lead="Praktická hodina, kterou vedou studenti studentům. Žádný prodej, žádné sbírání kontaktů."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#objednavka" className="btn btn-lime">
            Objednat workshop
          </a>
          <a href={LESSON_PLAN} className="btn btn-outline">
            Stáhnout metodiku ke hře (PDF)
          </a>
        </div>
      </PageHero>

      <section className="wrap section grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="h2">Jak to probíhá</h2>
          <ol className="mt-8 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-5">
                <span aria-hidden className="w-8 shrink-0 font-display text-3xl font-extrabold leading-none text-primary">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="h2">Co potřebujeme od školy</h2>
          <ul className="mt-8 list-disc space-y-3 pl-5">
            <li>projektor</li>
            <li>45 minut na ZŠ, 90 minut na SŠ a VŠ</li>
            <li>žáky s mobilem, nebo počítačovou učebnu</li>
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section">
          <h2 className="h2">Moduly</h2>
          <p className="mt-4 max-w-prose">Všechny moduly nabízíme na SŠ a VŠ. Pro 9. třídy jsme vybrali ty, které dávají smysl už teď.</p>
          <ul className="mt-8 border-t border-border">
            {MODULES.map((m) => (
              <li
                key={m.key}
                className="grid gap-x-8 gap-y-1 border-b border-border py-5 md:grid-cols-[2fr_3fr_auto] md:items-baseline"
              >
                <h3 className="font-display text-lg font-bold md:text-xl">{m.title}</h3>
                <p>{m.outcome}</p>
                <p className="small">
                  <span
                    className={`inline-block rounded-full px-3 py-1 font-medium ${m.zs === "ne" ? "border border-border text-muted" : "bg-primary text-white"}`}
                  >
                    9. třída: {ZS[m.zs]}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="objednavka" className="wrap section">
        <h2 className="h2">Objednat workshop</h2>
        <div className="mt-8 max-w-3xl">
          <Form
            form="workshop"
            submit="Odeslat objednávku"
            consent={CONSENTS.workshop}
            success="Děkujeme. Ozveme se do 5 pracovních dnů na e-mail, který jste zadali."
            fields={[
              { name: "school_name", label: "Název školy", autoComplete: "organization" },
              { name: "city", label: "Město", autoComplete: "address-level2" },
              { name: "contact_name", label: "Vaše jméno", autoComplete: "name" },
              { name: "contact_email", label: "E-mail", type: "email", autoComplete: "email" },
              {
                name: "grade",
                label: "Ročník",
                type: "select",
                options: GRADES.map((g) => ({ value: g, label: g })),
              },
              { name: "student_count", label: "Počet žáků", type: "number" },
              {
                name: "module",
                label: "Modul",
                type: "select",
                options: [
                  ...MODULES.map((m) => ({ value: m.key, label: m.title })),
                  { value: "poradte", label: "Nevím, poraďte mi" },
                ],
              },
              {
                name: "preferred_date",
                label: "Preferovaný termín",
                optional: true,
                hint: "Například druhá půlka října, úterý dopoledne",
              },
              { name: "note", label: "Poznámka", type: "textarea", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
