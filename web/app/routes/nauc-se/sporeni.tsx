import { useState } from "react";
import { kc, percent, plural } from "../../../../minihra/engine/format.ts";
import { Block, Lab, LessonPage, Slider } from "../../components/lekce/LessonPage";
import { CISLA } from "../../content/cisla";
import { PAGES } from "../../content/pages";
import { eaten, realValue } from "../../lib/rust";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekceSporeni);

export default function SavingsLesson() {
  return (
    <LessonPage
      slug="sporeni"
      title={
        <>
          Úrok 5 % <mark>s hvězdičkou</mark>
        </>
      }
      lead="Banky se předhánějí v úrocích na spořicích účtech. Nejvyšší číslo na plakátu ale skoro nikdy nedostaneš na všechny peníze a na celý rok."
      quiz={[
        {
          q: "Spořicí účet nese 3 %, inflace je 3 %. Co se děje s úsporami?",
          options: ["Rostou o 3 % ročně", "Zhruba drží hodnotu, spíš trochu ztrácejí", "Zdvojnásobí se"],
          right: 1,
          why: "Z úroku ti banka strhne 15% daň, takže čistě máš 2,55 %. Na inflaci to těsně nestačí.",
        },
        {
          q: "Banka zkrachuje a ty v ní máš 80 000 Kč. Co s nimi bude?",
          options: ["Přijdeš o ně", "Vyplatí ti je Garanční systém", "Dostaneš polovinu"],
          right: 1,
          why: "Vklady jsou pojištěné do výše 100 000 eur na člověka a banku. Platí to pro banky a záložny, ne pro investice ani kryptoměny.",
        },
        {
          q: "Proč tedy vůbec spořicí účet, když nevydělá?",
          options: ["Kvůli rezervě, peníze jsou hned po ruce", "Kvůli slevám v obchodech", "Nemá to smysl"],
          right: 0,
          why: "Na spořicí účet patří rezerva a peníze, které budeš v příštích letech potřebovat. Peníze na desítky let mají jiné možnosti.",
        },
      ]}
      today={
        <p>
          Najdi v aplikaci svojí banky, jaký úrok máš teď, po splnění podmínek i bez nich. Peníze ležící na
          běžném účtu mají většinou nulu.
        </p>
      }
    >
      <Lab
        title="Klikni na hvězdičku"
        intro="Reklama je vymyšlená, podmínky v ní jsou z nabídek, které banky v Česku skutečně dávají."
      >
        <BankAd />
      </Lab>
      <section className="wrap grid gap-10 py-12 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="h2">Co s tisícovkou udělalo pět let</h2>
          <p className="lead mt-4">
            Tisícovka schovaná v šuplíku na začátku roku 2021 koupila na konci roku 2025 to, co dřív stálo{" "}
            <mark className="tight whitespace-nowrap text-3xl">{kc(eaten(1_000))}</mark>
          </p>
          <p className="mt-4">
            Tomu se říká <strong>inflace</strong>: ceny rostou a za stejné peníze koupíš míň. V posledních
            letech byla jednou skoro nulová a jednou patnáctiprocentní, dopředu ji nikdo přesně nezná.
          </p>
        </div>
        <Inflation />
      </section>
      <Lab title="Vydělává tvůj účet, nebo ne?" intro="Dej stranou 50 000 Kč a nastav úrok a inflaci.">
        <RealReturn />
      </Lab>
      <Block title="Tři otázky na každý spořicí účet">
        <p>
          <strong>Jaký úrok dostanu, když podmínky nesplním?</strong> Rozdíl bývá obrovský, třeba 5 % a 0,2 %.
        </p>
        <p>
          <strong>Do jaké částky platí?</strong> Nad limitem úrok často spadne skoro na nulu.
        </p>
        <p>
          <strong>Kdy to skončí?</strong> Úrok pro nové klienty trvá pár měsíců. Zapiš si datum do kalendáře.
        </p>
      </Block>
    </LessonPage>
  );
}

const TERMS = [
  { id: "doba", text: "platí první tři měsíce", why: "Potom úrok spadne na základní sazbu 0,2 %." },
  {
    id: "limit",
    text: "do zůstatku 50 000 Kč",
    why: "Z peněz nad tuhle částku dostaneš jen základní sazbu.",
  },
  {
    id: "karta",
    text: "při pěti platbách kartou měsíčně",
    why: "Jeden měsíc zapomeneš a pět procent nemáš. Banka s tím počítá.",
  },
  { id: "dan", text: "před zdaněním", why: "Z úroku se strhává 15% daň. Z 5 % ti zbyde 4,25 %." },
];

function BankAd() {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState<string[]>([]);
  const amount = 80_000;
  // Tři měsíce 5 % z 50 000 Kč, jinak 0,2 %. Po dani 15 %.
  const real = (50_000 * 0.05 * 0.25 + 30_000 * 0.002 * 0.25 + amount * 0.002 * 0.75) * (1 - CISLA.danUrok);
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="on-green self-start bg-green p-6 text-paper md:p-10">
        <p className="text-2xl font-bold leading-tight md:text-3xl">Vaše úspory si zaslouží víc. Úrok až</p>
        <p className="tight flex items-start text-[8rem] leading-[0.95] text-yellow md:text-[12rem]">
          5&nbsp;%
          <button
            type="button"
            aria-expanded={open}
            aria-label="Hvězdička: ukázat podmínky"
            onClick={() => setOpen(!open)}
            className="-ml-1 min-h-14 min-w-14 text-7xl leading-none hover:text-paper md:text-9xl"
          >
            *
          </button>
        </p>
        {open && (
          <ul className="mt-4 flex flex-wrap gap-2 border-t-2 border-paper pt-5">
            {TERMS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  aria-pressed={read.includes(t.id)}
                  onClick={() => setRead(read.includes(t.id) ? read : [...read, t.id])}
                  className="min-h-11 rounded-full border-2 border-paper px-4 font-bold hover:bg-paper hover:text-ink aria-pressed:bg-yellow aria-pressed:text-ink"
                >
                  {t.text}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div aria-live="polite" className="space-y-4 text-lg">
        {!open && <p className="lead">Reklama slibuje 5 %. Podmínky otevřeš hvězdičkou.</p>}
        {open && read.length === 0 && <p className="lead">Teď klikni na jednotlivé podmínky.</p>}
        {TERMS.filter((t) => read.includes(t.id)).map((t) => (
          <p key={t.id} className="border-l-8 border-green pl-4">
            <strong>{t.text[0].toUpperCase() + t.text.slice(1)}.</strong> {t.why}
          </p>
        ))}
        {read.length === TERMS.length && (
          <p className="tear bg-paper p-6">
            Uložíš {kc(amount)} na rok a čekáš {kc(amount * 0.05)}. I když pokaždé splníš podmínky, přijde ti
            zhruba <mark className="tight whitespace-nowrap text-3xl">{kc(real)}</mark>. To je{" "}
            {percent(real / amount)}.
          </p>
        )}
      </div>
    </div>
  );
}

function Inflation() {
  const max = Math.max(...CISLA.inflace.map((i) => i.mira));
  return (
    <figure>
      <ul className="flex h-72 items-end gap-2 border-b-4 border-ink md:gap-4">
        {CISLA.inflace.map((i) => (
          <li key={i.rok} className="flex h-full flex-1 flex-col justify-end text-center">
            <span className="tight tnum text-xl leading-tight md:text-3xl">{percent(i.mira / 100)}</span>
            <span
              aria-hidden
              className={i.mira > 10 ? "bg-error" : "bg-green"}
              style={{ height: `${(i.mira / max) * 82}%` }}
            />
          </li>
        ))}
      </ul>
      <div aria-hidden className="tnum mt-1 flex gap-2 text-center md:gap-4">
        {CISLA.inflace.map((i) => (
          <span key={i.rok} className="flex-1">
            {i.rok}
          </span>
        ))}
      </div>
      <figcaption className="small mt-3 text-muted">
        Průměrná roční inflace v Česku podle ČSÚ. V listopadu 2026 byla meziročně 2,4 %.
      </figcaption>
    </figure>
  );
}

function RealReturn() {
  const [interest, setInterest] = useState(3);
  const [inflation, setInflation] = useState(3);
  const [years, setYears] = useState(10);
  const real = realValue(50_000, years, interest / 100, inflation / 100);
  const diff = real - 50_000;
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="space-y-6">
        <Slider
          id="urok"
          label="Úrok na účtu"
          value={interest}
          min={0}
          max={8}
          step={0.5}
          shown={percent(interest / 100)}
          onChange={setInterest}
        />
        <Slider
          id="inflace"
          label="Inflace"
          value={inflation}
          min={0}
          max={12}
          step={0.5}
          shown={percent(inflation / 100)}
          onChange={setInflation}
        />
        <Slider
          id="roky"
          label="Doba"
          value={years}
          min={1}
          max={20}
          step={1}
          shown={plural(years, "rok", "roky", "let")}
          onChange={setYears}
        />
      </div>
      <div aria-live="polite" className="self-center">
        <p className="lead">Za úspory pak koupíš to, co dneska stojí</p>
        <p className="tight tnum mt-2 text-6xl leading-none md:text-8xl">
          <mark>{kc(real)}</mark>
        </p>
        <p className="lead mt-5">
          {Math.abs(diff) < 500
            ? "Hodnota se skoro nezměnila."
            : diff < 0
              ? `Na účtu vidíš víc korun než na začátku, ale koupíš za ně o ${kc(-diff)} míň.`
              : `Po dani i po inflaci jsi o ${kc(diff)} v plusu.`}
        </p>
      </div>
    </div>
  );
}
