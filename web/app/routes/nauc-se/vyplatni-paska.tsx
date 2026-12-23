import { useState } from "react";
import { kc } from "../../../../minihra/engine/format.ts";
import { Block, Check, Lab, LessonPage, Slider } from "../../components/lekce/LessonPage";
import { CISLA } from "../../content/cisla";
import { PAGES } from "../../content/pages";
import { employerCost, netPay } from "../../lib/mzda";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekcePaska);

export default function PayslipLesson() {
  return (
    <LessonPage
      slug="vyplatni-paska"
      title={
        <>
          Kam zmizelo <mark>šest tisíc?</mark>
        </>
      }
      lead="Ve smlouvě máš 32 000 Kč hrubého. Na účet přijde 26 058 Kč. Nikdo tě neokradl, jen je potřeba umět přečíst pásku."
      quiz={[
        {
          q: "Která částka ti přijde na účet?",
          options: ["Hrubá mzda", "Čistá mzda", "Náklady zaměstnavatele"],
          right: 1,
          why: "Čistá mzda je hrubá mzda po odečtení pojištění a daně. S ní počítej, když plánuješ nájem.",
        },
        {
          q: "V prvním měsíci ti chybí 2 570 Kč. Kde hledat chybu?",
          options: ["V podepsaném prohlášení poplatníka", "Ve zdravotní pojišťovně", "V bance"],
          right: 0,
          why: "Bez podepsaného prohlášení firma nesmí odečíst slevu na poplatníka. Podepíšeš ho v personálním a slevu ti začnou počítat.",
        },
        {
          q: "Máš dvě práce najednou. Kde prohlášení podepíšeš?",
          options: ["V obou", "Jen v jedné", "V žádné"],
          right: 1,
          why: "Ve stejném měsíci ho můžeš mít jen u jednoho zaměstnavatele. Vyplatí se dát ho tam, kde bereš víc.",
        },
      ]}
      today={
        <p>
          Najdi svou poslední výplatní pásku, nebo si půjč pásku od rodičů. Najdi na ní hrubou mzdu, pojištění
          a slevu na poplatníka. Když tam sleva 2 570 Kč není, zeptej se v personálním proč.
        </p>
      }
    >
      <Lab
        title="Klikni na řádek, který ti není jasný"
        intro="Nastav si hrubou mzdu z nabídky práce a sleduj, co z ní zbyde."
      >
        <Payslip />
      </Lab>
      <Block title="Hrubá, čistá a ta třetí">
        <p>
          <strong>Hrubá mzda</strong> je číslo ve smlouvě a v inzerátu. <strong>Čistá mzda</strong> přijde na
          účet. A pak je tu částka, kterou na pásce často vůbec neuvidíš: kolik za tebe zaplatí firma celkem.
        </p>
        <p>
          Při 32 000 Kč hrubého stojíš firmu {kc(employerCost(32_000))}. Navíc totiž platí 24,8 % na sociální
          a 9 % na zdravotní pojištění. Hodí se to vědět, až budeš mluvit o platu.
        </p>
      </Block>
      <Block title="Co si za to kupuješ">
        <p>
          Sociální pojištění platí důchody a peníze, když marodíš déle nebo jsi na mateřské. Zdravotní
          pojištění platí doktory a nemocnice. Z daní jsou školy, silnice nebo policie.
        </p>
        <p>
          Když ti někdo nabídne práci <strong>na ruku</strong>, nic z toho za tebe neplatí. Nemáš nemocenskou,
          výplatu nijak neprokážeš a roky práce se ti nezapočítají do důchodu.
        </p>
      </Block>
    </LessonPage>
  );
}

function Payslip() {
  const [gross, setGross] = useState(32_000);
  const [signed, setSigned] = useState(true);
  const [student, setStudent] = useState(false);
  const [open, setOpen] = useState("credit");
  const p = netPay(gross, { signed, student: student && signed });

  const rows = [
    {
      key: "gross",
      label: "Hrubá mzda",
      value: kc(p.gross),
      why: `Číslo ze smlouvy. V roce ${CISLA.rok} nesmí být za plný úvazek nižší než ${kc(CISLA.minimalniMzda)}, to je minimální mzda.`,
    },
    {
      key: "social",
      label: "Sociální pojištění 7,1 %",
      value: kc(-p.social),
      why: "6,5 % jde na důchody a 0,6 % na nemocenskou, ze které bereš peníze, když marodíš déle než 14 dní.",
    },
    {
      key: "health",
      label: "Zdravotní pojištění 4,5 %",
      value: kc(-p.health),
      why: "Dalších 9 % platí firma. Dohromady je to 13,5 % a dostane je tvoje zdravotní pojišťovna.",
    },
    {
      key: "tax",
      label: "Daň 15 % před slevou",
      value: kc(-p.taxBase),
      why: "Počítá se z hrubé mzdy zaokrouhlené na stovky nahoru. Každý měsíc platíš zálohu, po roce se to přepočítá načisto.",
    },
    {
      key: "credit",
      label: student && signed ? "Sleva na poplatníka a studenta" : "Sleva na poplatníka",
      value: `+${kc(p.credit)}`,
      why: signed
        ? "2 570 Kč měsíčně, o které zaplatíš na dani míň. Student do 26 let má od roku 2027 dalších 335 Kč, když v práci doloží potvrzení o studiu."
        : "Nula, protože prohlášení není podepsané. Přicházíš každý měsíc o 2 570 Kč. Zpátky je dostaneš až přes daňové přiznání.",
    },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="space-y-6 self-start">
        <Slider
          id="hruba"
          label="Hrubá mzda"
          value={gross}
          min={25_000}
          max={60_000}
          step={500}
          shown={kc(gross)}
          onChange={setGross}
        />
        <Check
          label="Prohlášení poplatníka mám podepsané"
          note="Dostaneš ho v personálním první den."
          checked={signed}
          onChange={setSigned}
        />
        <Check
          label="Ještě studuju a mám potvrzení o studiu"
          note="Platí do 26 let."
          checked={student}
          onChange={setStudent}
        />
      </div>
      <div className="tear bars bg-paper">
        <p className="tight flex justify-between gap-4 px-5 py-4 text-2xl uppercase leading-none md:px-7">
          <span>Výplatní páska</span>
          <span>leden {CISLA.rok}</span>
        </p>
        {rows.map((r) => (
          <div key={r.key}>
            <button
              type="button"
              aria-expanded={open === r.key}
              onClick={() => setOpen(open === r.key ? "" : r.key)}
              className="flex min-h-12 w-full items-baseline justify-between gap-4 px-5 py-3 text-left text-lg hover:bg-yellow md:px-7"
            >
              <span
                className={open === r.key ? "font-bold" : "underline decoration-dotted underline-offset-4"}
              >
                {r.label}
              </span>
              <span className="tnum whitespace-nowrap">{r.value}</span>
            </button>
            {open === r.key && <p className="max-w-prose px-5 pb-4 md:px-7">{r.why}</p>}
          </div>
        ))}
        <p className="flex items-baseline justify-between gap-4 px-5 py-5 md:px-7" aria-live="polite">
          <span className="text-lg font-bold">Na účet</span>
          <span className="tight tnum whitespace-nowrap text-5xl leading-none md:text-6xl">
            <mark>{kc(p.net)}</mark>
          </span>
        </p>
      </div>
    </div>
  );
}
