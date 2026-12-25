import { Link } from "react-router";
import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { GRADES } from "../../supabase/functions/_shared/options";
import { Form } from "../components/Form";
import { PageHero } from "../components/PageHero";
import { LESSON } from "../content/lesson";
import { MODULES } from "../content/modules";
import { PAGES } from "../content/pages";
import { LESSON_PLAN, site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.skoly);

const PARTS = { ano: "i pro 9. třídu", základ: "v 9. třídě zkráceně", ne: "jen SŠ a VŠ" };

const WORRIES = [
  {
    q: "Nebude to skrytá reklama na banku?",
    a: "Nebude. Lektor ani host nesmí doporučit konkrétní banku, fond ani aplikaci, nerozdává letáky a nesbírá kontakty. Partneři to podepisují v etickém kodexu, který si můžete stáhnout.",
  },
  {
    q: "Kdo přijde do třídy?",
    a: "Proškolený student nebo studentka, podle možností s hostem z praxe. Jména vám pošleme předem. Učitel zůstává celou dobu ve třídě.",
  },
  {
    q: "Zapadne to do školního programu?",
    a: "Finanční gramotnost je povinnou součástí výuky na středních i základních školách. Workshop se hodí do ekonomiky, základů společenských věd, občanky i matematiky.",
  },
  {
    q: "Co když žáci nemají mobil nebo data?",
    a: "Stačí jeden telefon do dvojice, nebo počítačová učebna. Hra se po načtení obejde bez připojení a nic se neinstaluje.",
  },
  {
    q: "Budou žáci mluvit o penězích doma?",
    a: "Ne. Pracujeme s vymyšlenými příběhy a na rodinu se neptáme. Test je beze jména.",
  },
  {
    q: "Kolik času to vezme mně?",
    a: "Asi deset minut: vyplníte objednávku a potvrdíte termín. Zpátky dostanete souhrn výsledků třídy.",
  },
];

export default function Schools() {
  return (
    <>
      <PageHero
        title="Hodina, na které se smí na mobil"
        lead="Přijedeme k vám s workshopem o penězích. Vede ho proškolený student, třída u něj hraje hru a vy na konci dostanete výsledky. Škola neplatí nic."
        photo="lavice"
      >
        <a href="#objednavka" className="btn btn-main">
          Objednat workshop
        </a>
        <Link to="/ke-stazeni" className="link inline-flex min-h-11 items-center text-lg font-semibold">
          Stáhnout materiály
        </Link>
      </PageHero>

      <section className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="h2">Devadesát minut po minutách</h2>
          <p className="lead mt-5">
            Na střední a vysoké bereme dvouhodinovku. V deváté třídě se vejdeme do 45 minut a hrajeme
            jednodušší režim s kapesným a letní brigádou.
          </p>
          <p className="mt-4">
            Potřebujeme jen projektor a žáky s mobilem. Test na začátku a na konci je stejný, takže uvidíte,
            co si třída odnesla.
          </p>
        </div>
        <ol className="bars overflow-hidden rounded-xl border border-border">
          {LESSON.map((l) => (
            <li
              key={l.title}
              style={{ minHeight: `${l.minutes * 0.31}rem` }}
              className={`flex gap-4 px-4 py-2.5 md:gap-8 md:px-6 ${l.className}`}
            >
              <span className="tight tnum w-20 shrink-0 text-xl leading-snug">{l.minutes} min</span>
              <span className="leading-snug">
                <strong className="md:text-lg">{l.title}</strong>
                {l.minutes > 10 && <span className="block">{l.detail}</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mist">
        <div className="wrap sec">
          <h2 className="h2">Vyberte téma</h2>
          <ul className="bars mt-8 rounded-xl border border-border bg-paper">
            {MODULES.map((m) => (
              <li
                key={m.key}
                className="grid gap-x-10 gap-y-1 px-4 py-4 md:grid-cols-[4fr_7fr_2.5fr] md:items-baseline md:px-7"
              >
                <h3 className="h3">{m.title}</h3>
                <p>{m.outcome}</p>
                <p className="text-muted md:text-right">{PARTS[m.zs]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2 max-w-3xl">Co se učitelé a ředitelé ptají jako první</h2>
        <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {WORRIES.map((w) => (
            <div key={w.q}>
              <dt className="text-lg font-semibold">{w.q}</dt>
              <dd className="mt-1.5 max-w-prose text-muted">{w.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <h2 className="h2">Nechcete čekat? Odučte ji sami.</h2>
          <div>
            <p className="lead">
              Metodika má časový plán, otázky do diskuze i odpovědi na věci, na které se třída zeptá. Hru
              pustíte na projektoru nebo ji žáci otevřou v mobilu.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={LESSON_PLAN} className="btn btn-main">
                Metodika na jednu hodinu (PDF)
              </a>
              <Link
                to="/ke-stazeni#skoly"
                className="link inline-flex min-h-11 items-center text-lg font-semibold"
              >
                Pracovní listy a plakát
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="objednavka" className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div>
          <h2 className="h2">Objednat workshop</h2>
          <ol className="mt-6 list-decimal space-y-2 pl-5 text-lg">
            <li>Vyplníte objednávku.</li>
            <li>Do pěti pracovních dnů se ozveme a domluvíme termín.</li>
            <li>Přijedeme, odučíme a pošleme vám výsledky třídy.</li>
          </ol>
          {site.schoolsEmail && (
            <p className="mt-6">
              Radši e-mail? Napište na{" "}
              <a href={`mailto:${site.schoolsEmail}`} className="link">
                {site.schoolsEmail}
              </a>
              .
            </p>
          )}
        </div>
        <Form
          polite
          form="workshop"
          submit="Odeslat objednávku"
          consent={CONSENTS.workshop}
          success={{
            title: "Objednávku máme",
            next: [
              "Potvrzení vám přišlo e-mailem.",
              "Do pěti pracovních dnů navrhneme termín a pošleme jméno lektora.",
              "Týden předem se připomeneme.",
            ],
          }}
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
              label: "Téma",
              type: "select",
              options: [
                ...MODULES.map((m) => ({ value: m.key, label: m.title })),
                { value: "poradte", label: "Nevím, poraďte mi" },
              ],
            },
            {
              name: "preferred_date",
              label: "Kdy by se to hodilo",
              optional: true,
              hint: "Například druhá půlka října, úterý dopoledne",
            },
            { name: "note", label: "Poznámka", type: "textarea", optional: true },
          ]}
        />
      </section>
    </>
  );
}
