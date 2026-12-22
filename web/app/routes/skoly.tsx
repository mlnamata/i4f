import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { GRADES } from "../../supabase/functions/_shared/options";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { MODULES } from "../content/modules";
import { PAGES } from "../content/pages";
import { LESSON_PLAN } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.skoly);

const PARTS = { ano: "i pro 9. třídu", základ: "v 9. třídě zkráceně", ne: "jen SŠ a VŠ" };

export default function Schools() {
  return (
    <>
      <PageHero
        tone="pink"
        title="Hodina o penězích, kterou k vám přivezeme"
        lead="Workshop vede proškolený student, podle možností i s hostem z praxe. Pro školu je zdarma, nic neprodáváme a kontakty na žáky nesbíráme."
      >
        <a href="#objednavka" className="btn btn-main">
          Objednat workshop
        </a>
      </PageHero>

      <section className="wrap py-14 md:py-20">
        <h2 className="h2">Vyberte téma</h2>
        <ul className="mt-8">
          {MODULES.map((m) => (
            <li
              key={m.key}
              className="grid gap-x-10 gap-y-1 border-t-2 border-ink py-5 md:grid-cols-[5fr_6fr_3fr] md:items-baseline"
            >
              <h3 className="h3">{m.title}</h3>
              <p>{m.outcome}</p>
              <p className="small font-bold md:text-right">{PARTS[m.zs]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">Co bude po objednávce</h2>
            <p className="lead mt-5">
              Do pěti pracovních dnů se ozveme a domluvíme termín. Lektor přijede s připravenou
              hodinou, žáci si na konci zahrají hru a vyplní krátký test. Souhrnné výsledky třídy vám
              pošleme e-mailem.
            </p>
          </div>
          <div>
            <h2 className="h2">Co budeme potřebovat</h2>
            <p className="lead mt-5">
              Projektor a žáky s mobilem, nebo počítačovou učebnu. Na střední a vysoké si vyhraďte 90
              minut, na základní 45.
            </p>
            <a href={LESSON_PLAN} className="link mt-4 inline-flex min-h-11 items-center font-bold">
              Metodika ke hře (PDF)
            </a>
          </div>
        </div>
      </section>

      <section id="objednavka" className="wrap py-14 md:py-20">
        <h2 className="h2">Objednat workshop</h2>
        <div className="mt-8 max-w-3xl">
          <Form
            form="workshop"
            submit="Odeslat objednávku"
            consent={CONSENTS.workshop}
            success="Objednávku máme. Do pěti pracovních dnů se ozveme na e-mail, který jste zadali."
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
