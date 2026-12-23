import { useState } from "react";
import { kc, percent, plural } from "../../../../minihra/engine/format.ts";
import { Block, Check, Lab, LessonPage, Slider } from "../../components/lekce/LessonPage";
import { PAGES } from "../../content/pages";
import { invest } from "../../lib/rust";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekceInvestovani);

export default function InvestLesson() {
  return (
    <LessonPage
      slug="investovani"
      title={
        <>
          Investice na <mark>třicet let</mark>
        </>
      }
      lead="Investovat můžeš i s pětistovkou měsíčně. Nejdůležitější přitom není, co přesně koupíš, ale kolik máš času, kolik platíš na poplatcích a co uděláš, až to spadne."
      quiz={[
        {
          q: "Dlužíš 15 000 Kč na kreditce s úrokem 25 %. Co s volnými penězi?",
          options: [
            "Investovat, ať vydělávají",
            "Nejdřív splatit kreditku",
            "Koupit krypto a splatit to ze zisku",
          ],
          right: 1,
          why: "Splacený dluh je jistých 25 % ročně. Žádná investice ti to nezaručí.",
        },
        {
          q: "Fond za rok spadl o 30 %. Peníze potřebuješ za 25 let. Co ti pomůže nejvíc?",
          options: ["Všechno prodat, dokud něco zbývá", "Držet se plánu", "Sledovat kurz každou hodinu"],
          right: 1,
          why: "Prodejem ztrátu potvrdíš. Široce rozložené akcie se z velkých propadů v minulosti zotavily, i když to někdy trvalo řadu let. Jistotu to nedává, proto do nich patří jen peníze na dlouho.",
        },
        {
          q: "Někdo ti slibuje 3 % měsíčně bez rizika. Co to je?",
          options: ["Dobrá příležitost", "Podvod", "Spořicí účet"],
          right: 1,
          why: "3 % měsíčně je přes 42 % ročně. Vyšší výnos bez rizika neexistuje a kdo ho slibuje, lže.",
        },
      ]}
      today={
        <p>
          Ještě nic nekupuj. Napiš si tři věci: jak velkou rezervu máš, jestli něco dlužíš a na kdy budeš
          peníze potřebovat. Podle toho poznáš, jestli je na investice čas teď, nebo za rok.
        </p>
      }
    >
      <section className="wrap grid gap-10 py-12 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="h2">Můžeš vůbec začít?</h2>
          <p className="lead mt-4">Odškrtni, co platí. Bez všech tří na investice ještě počkej.</p>
        </div>
        <Ready />
      </section>
      <Lab
        title="Co udělá čas a co poplatek"
        intro="Počítáme s výnosem 6 % ročně před poplatky. Je to předpoklad pro příklad, skutečný výnos bude jiný a některé roky záporný."
      >
        <Growth />
      </Lab>
      <Lab
        title="Rok, kdy třetina zmizí"
        intro="Je ti 28 a pět let si posíláš peníze do akciového fondu. Tohle vidíš v aplikaci."
      >
        <Crash />
      </Lab>
      <Block title="Pár slov, která potkáš">
        <p>
          <strong>Akcie</strong> je kousek firmy. Když se jí daří, roste a někdy vyplácí podíl na zisku. Když
          zkrachuje, máš nulu.
        </p>
        <p>
          <strong>Dluhopis</strong> je půjčka státu nebo firmě. I firma, které půjčíš, může zkrachovat.
        </p>
        <p>
          <strong>Indexový fond nebo ETF</strong> drží najednou stovky i tisíce akcií. Krach jedné firmy tě
          tolik nebolí, propad celého trhu ano.
        </p>
        <p>
          Kdo ti u nás smí investice nabízet, ověříš v{" "}
          <a className="link" href="https://jerrs.cnb.cz">
            seznamu České národní banky
          </a>
          . Do osmnácti si investiční účet většinou neotevřeš bez rodičů.
        </p>
      </Block>
    </LessonPage>
  );
}

const CONDITIONS = [
  { label: "Mám rezervu aspoň na tři měsíce", note: "Jinak budeš prodávat zrovna, když to klesne." },
  { label: "Nemám drahý dluh", note: "Kreditku, kontokorent ani půjčku přes 10 % ročně." },
  { label: "Peníze nebudu potřebovat aspoň pět, líp deset let", note: "Na auto za dva roky patří spoření." },
];

function Ready() {
  const [checks, setChecks] = useState([false, false, false]);
  const n = checks.filter(Boolean).length;
  return (
    <div className="border-2 border-ink p-6 md:p-8">
      <div className="space-y-5 text-lg">
        {CONDITIONS.map((c, i) => (
          <Check
            key={c.label}
            label={c.label}
            note={c.note}
            checked={checks[i]}
            onChange={(v) => setChecks(checks.map((x, k) => (k === i ? v : x)))}
          />
        ))}
      </div>
      <p aria-live="polite" className="lead mt-6 border-t-2 border-ink pt-5 font-bold">
        {n === 3
          ? "Základy máš. Teď dává smysl učit se, do čeho investovat."
          : "Zatím spoř a splácej. Trh ti neuteče."}
      </p>
    </div>
  );
}

function Growth() {
  const [monthly, setMonthly] = useState(1_000);
  const [years, setYears] = useState(30);
  const [fee, setFee] = useState(2);
  const cheap = invest(monthly, years, 0.06, 0.002);
  const dear = invest(monthly, years, 0.06, fee / 100);
  const paid = monthly * 12 * years;
  const end = cheap.at(-1)!;
  const lost = end - dear.at(-1)!;
  const line = (v: number[]) =>
    v
      .map(
        (y, i) => `${i ? "L" : "M"}${((i / years) * 400).toFixed(1)},${(200 - (y / end) * 185).toFixed(1)}`,
      )
      .join("");
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="space-y-6">
        <Slider
          id="mesicne"
          label="Měsíčně"
          value={monthly}
          min={200}
          max={5_000}
          step={100}
          shown={kc(monthly)}
          onChange={setMonthly}
        />
        <Slider
          id="doba"
          label="Jak dlouho"
          value={years}
          min={5}
          max={45}
          step={1}
          shown={plural(years, "rok", "roky", "let")}
          onChange={setYears}
        />
        <Slider
          id="fee"
          label="Poplatek dražšího fondu"
          value={fee}
          min={0.5}
          max={3}
          step={0.1}
          shown={`${percent(fee / 100)} ročně`}
          onChange={setFee}
        />
      </div>
      <figure>
        <svg viewBox="0 0 400 204" className="block w-full" aria-hidden>
          <path d={`${line(cheap)}L400,200L0,200Z`} className="fill-orange" />
          <path d={`${line(dear)}L400,200L0,200Z`} className="fill-pink" />
          <path d={`M0,200L400,${200 - (paid / end) * 185}L400,200Z`} className="fill-ink" />
          <path d="M0 202H400" className="stroke-ink" strokeWidth="4" />
        </svg>
        <figcaption aria-live="polite">
          <dl className="tnum mt-4 grid gap-x-6 gap-y-2 text-lg sm:grid-cols-3">
            {[
              ["bg-ink", "Vložíš", paid],
              ["bg-pink", `S poplatkem ${percent(fee / 100)}`, dear.at(-1)!],
              ["bg-orange", "S poplatkem 0,2 %", end],
            ].map(([tone, label, value]) => (
              <div key={label}>
                <dt className="small flex items-center gap-2">
                  <span aria-hidden className={`h-4 w-4 ${tone}`} />
                  {label}
                </dt>
                <dd className="tight text-3xl leading-tight">
                  {kc(Math.round(Number(value) / 1000) * 1000)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="lead mt-4">
            {lost > 1_000
              ? `Rozdíl v poplatku vypadá jako drobnost, za ${plural(years, "rok", "roky", "let")} tě ale stojí ${kc(Math.round(lost / 1000) * 1000)}.`
              : "Poplatky jsou skoro stejné, takže i výsledek."}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}

const MOVES = {
  prodat: {
    label: "Prodat, než to spadne ještě víc",
    text: "Ztráta 23 000 Kč je teď skutečná. Trh může klesat dál, nebo se za pár měsíců otočit. To druhé už ale sleduješ zvenku a většina lidí nakoupí zpátky dráž.",
  },
  drzet: {
    label: "Nechat být a posílat dál",
    text: "Stejná částka teď koupí víc podílů, protože jsou levnější. Je to nepříjemné, ale s propadem plán počítal: rezerva stojí na účtu a peníze potřebuješ až za desítky let.",
  },
  pridat: {
    label: "Vzít rezervu a přikoupit",
    text: "Lákavé, dokud se ti nerozbije auto. Bez rezervy pak nezbyde než prodávat se ztrátou. Rezerva není na nákupy ve slevě.",
  },
} as const;

function Crash() {
  const [move, setMove] = useState<keyof typeof MOVES | null>(null);
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="on-dark self-start rounded-3xl bg-ink p-6 text-paper">
        <p>Akciový fond</p>
        <p className="tight tnum text-6xl leading-none">{kc(47_000)}</p>
        <p className="tnum mt-1 text-xl font-bold text-pink">−23 000 Kč, −33 %</p>
        <svg viewBox="0 0 300 120" aria-hidden className="mt-6 block w-full">
          <path
            d="M0 86 30 78 60 80 90 62 120 56 150 40 180 34 205 18 216 40 228 36 240 72 252 66 264 98 276 92 300 108"
            className="fill-none stroke-pink"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <ul className="space-y-2">
          {(Object.keys(MOVES) as (keyof typeof MOVES)[]).map((m) => (
            <li key={m}>
              <button
                type="button"
                aria-pressed={move === m}
                onClick={() => setMove(m)}
                className="min-h-14 w-full rounded-lg border-2 border-ink bg-paper px-5 py-3 text-left text-lg font-bold hover:bg-yellow aria-pressed:bg-ink aria-pressed:text-paper"
              >
                {MOVES[m].label}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-5 min-h-24 max-w-prose text-lg">
          {move && MOVES[move].text}
        </p>
        <p className="small text-muted">
          V roce 2008 ztratil index světových akcií MSCI World víc než třetinu hodnoty. Nikdo dopředu nevěděl,
          kdy se otočí.
        </p>
      </div>
    </div>
  );
}
