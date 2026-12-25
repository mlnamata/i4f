import { useState } from "react";
import { kc, plural } from "../../../../minihra/engine/format.ts";
import { Block, Lab, LessonPage } from "../../components/lekce/LessonPage";
import { PAGES } from "../../content/pages";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekceRozpocet);

export default function BudgetLesson() {
  return (
    <LessonPage
      slug="rozpocet"
      title="Rozděl 26 tisíc do obálek"
      lead="Je první den v měsíci, bydlíš se spolubydlícími a přišla výplata. Než ji začneš utrácet, řekni každé tisícovce, kam patří."
      quiz={[
        {
          q: "Tvoje nutné výdaje jsou 17 000 Kč měsíčně. Kolik je rezerva na tři měsíce?",
          options: ["17 000 Kč", "26 000 Kč", "51 000 Kč"],
          right: 2,
          why: "Tři krát 17 000 Kč. Rezerva se počítá z výdajů, ne z výplaty, protože právě ty musíš zaplatit, i když přijdeš o práci.",
        },
        {
          q: "Kam si dáš rezervu?",
          options: ["Do akcií, ať vydělává", "Na spořicí účet, kde je hned po ruce", "Do šuplíku"],
          right: 1,
          why: "Rezerva musí být dostupná do druhého dne a nesmí klesnout zrovna ve chvíli, kdy ji potřebuješ.",
        },
        {
          q: "Kdy je nejlepší poslat peníze stranou?",
          options: ["Hned po výplatě", "Na konci měsíce, co zbyde", "Až budu brát víc"],
          right: 0,
          why: "Na konci měsíce většinou nezbyde nic. Trvalý příkaz den po výplatě to vyřeší za tebe.",
        },
      ]}
      today={
        <p>
          Otevři bankovní aplikaci a sečti, kolik jsi za poslední měsíc utratil nebo utratila za jídlo venku a
          předplatné. Potom nastav trvalý příkaz na spořicí účet na den po výplatě nebo kapesném. Klidně 200
          Kč.
        </p>
      }
    >
      <Lab
        title="Pět obálek, 26 tisícovek"
        intro="Nájem je daný. Zbytek rozděl podle sebe a pak pusť do toho skutečný měsíc."
      >
        <Envelopes />
      </Lab>
      <Block title="Pravidlo 50/30/20">
        <p>
          Jednoduchý výchozí bod: polovina příjmu na nutné věci, třetina na to, co chceš, pětina stranou. S
          první výplatou ve vlastním bydlení to většinou nevyjde, nájem a jídlo spolknou víc.
        </p>
        <p>
          Nevadí to. Pravidlo ber jako kompas: když ti nutné věci berou 65 %, hledej levnější bydlení nebo
          vyšší příjem, ne slevu na kafe.
        </p>
      </Block>
      <Block title="Rezerva není na kolo">
        <p>
          <strong>Rezerva</strong> je na věci, které nečekáš: pračka, zub, ztráta práce. Miř na tři až šest
          měsíců nutných výdajů.
        </p>
        <p>
          Kolo, dovolená a dárky k Vánocům nejsou překvapení. Pro ně si udělej vlastní obálku a dávej do ní
          každý měsíc trochu.
        </p>
      </Block>
    </LessonPage>
  );
}

const TOTAL = 26;
const ENVELOPES = [
  { key: "najem", label: "Nájem a energie", min: 9, fixed: true, tone: "bg-ink text-paper on-dark" },
  { key: "jidlo", label: "Jídlo, doprava, mobil", min: 6, tone: "bg-ink text-paper on-dark" },
  { key: "zabava", label: "Zábava a oblečení", min: 0, tone: "bg-fun text-ink" },
  { key: "rezerva", label: "Rezerva", min: 0, tone: "on-dark bg-reserve text-paper" },
  { key: "cil", label: "Něco většího", min: 0, tone: "bg-invest text-ink" },
] as const;
type Key = (typeof ENVELOPES)[number]["key"];
const START: Record<Key, number> = { najem: 9, jidlo: 6, zabava: 0, rezerva: 0, cil: 0 };

function Envelopes() {
  const [money, setMoney] = useState(START);
  const [month, setMonth] = useState(false);
  const left = TOTAL - Object.values(money).reduce((a, b) => a + b, 0);
  const add = (key: Key, d: number) => {
    setMonth(false);
    setMoney({ ...money, [key]: money[key] + d });
  };

  return (
    <div>
      <p className="lead" aria-live="polite">
        {left > 0 ? (
          <>
            Zbývá rozdělit <strong>{plural(left, "tisícovka", "tisícovky", "tisícovek")}</strong>.
          </>
        ) : (
          "Všechno má svoje místo."
        )}
      </p>
      <ul className="-mx-4 mt-6 grid grid-cols-2 md:mx-0 lg:grid-cols-5">
        {ENVELOPES.map((e) => (
          <li
            key={e.key}
            className={`flex flex-col p-4 md:p-6 ${e.tone} ${"fixed" in e ? "max-lg:col-span-2" : ""}`}
          >
            <span className="font-bold leading-tight">{e.label}</span>
            <span className="huge tnum mt-2 text-5xl xl:text-6xl">{kc(money[e.key] * 1000)}</span>
            <span
              aria-hidden
              className="my-3 flex min-h-4 flex-wrap content-start gap-1 lg:my-4 lg:min-h-[7rem]"
            >
              {Array.from({ length: money[e.key] }, (_, i) => (
                <span key={i} className="h-6 w-6 rounded-full bg-spark ring-2 ring-inset ring-ink" />
              ))}
            </span>
            {"fixed" in e ? (
              <span className="small mt-auto flex min-h-11 items-center">Podepsaná smlouva, nehýbe se.</span>
            ) : (
              <span className="mt-auto flex gap-2">
                <Round
                  label={`Ubrat tisícovku: ${e.label}`}
                  disabled={money[e.key] <= e.min}
                  onClick={() => add(e.key, -1)}
                >
                  −
                </Round>
                <Round
                  label={`Přidat tisícovku: ${e.label}`}
                  disabled={left === 0}
                  onClick={() => add(e.key, 1)}
                >
                  +
                </Round>
              </span>
            )}
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-main mt-8" disabled={left > 0} onClick={() => setMonth(true)}>
        {left > 0 ? "Nejdřív rozděl všechno" : "Pustit měsíc"}
      </button>
      <div aria-live="polite">{month && <Month money={money} />}</div>
    </div>
  );
}

function Round(props: { label: string; disabled: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-label={props.label}
      disabled={props.disabled}
      onClick={props.onClick}
      className="h-11 w-11 rounded-full border-[3px] border-current text-2xl font-bold leading-none hover:bg-mark hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
    >
      {props.children}
    </button>
  );
}

const WASHER = 4;

function Month({ money }: { money: Record<Key, number> }) {
  const covered = money.rezerva >= WASHER;
  const missing = WASHER - money.rezerva;
  const need = money.najem + money.jidlo;
  const months = money.rezerva ? Math.ceil((need * 3) / money.rezerva) : null;
  const notes = [
    covered
      ? "18. den se rozbila pračka a tvůj podíl na nové je 4 000 Kč. Zaplatíš ho z rezervy a měsíc jede dál."
      : `18. den se rozbila pračka a tvůj podíl na nové je 4 000 Kč. V rezervě chybí ${kc(missing * 1000)}, takže je bereš ze zábavy, od rodičů, nebo si půjčuješ.`,
    money.jidlo < 8
      ? "Na jídlo, dopravu a mobil máš míň než 8 000 Kč. Jde to, ale jen s vařením doma a bez aut."
      : "Na jídlo a dopravu máš rozumně.",
    money.zabava === 0
      ? "Na zábavu nemáš nic. Takový rozpočet lidi vydrží dva týdny a pak ho vzdají."
      : money.zabava > 6
        ? "Na zábavu jde hodně. Zkus z ní každý měsíc jednu tisícovku přehodit do rezervy."
        : "Zábava je v rozumné míře, rozpočet se dá dodržet.",
    months
      ? `Tímhle tempem naspoříš rezervu na tři měsíce (${kc(need * 3000)}) za ${plural(months, "měsíc", "měsíce", "měsíců")}.`
      : "Do rezervy nejde nic, takže příští rozbitá věc dopadne stejně.",
  ];
  return (
    <div className="panel mt-8 bg-paper p-6 md:p-10">
      <h3 className="huge text-5xl uppercase md:text-7xl">
        {covered ? "Pračka tě nepoložila" : "Tenhle měsíc bolel"}
      </h3>
      <ul className="mt-6 grid gap-x-12 gap-y-4 text-lg md:grid-cols-2">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
