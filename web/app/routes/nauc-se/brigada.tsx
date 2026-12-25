import { useState } from "react";
import { kc } from "../../../../minihra/engine/format.ts";
import { Block, Check, Lab, LessonPage, Slider } from "../../components/lekce/LessonPage";
import { CISLA } from "../../content/cisla";
import { PAGES } from "../../content/pages";
import { agreementPay, type Agreement } from "../../lib/mzda";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekceBrigada);

export default function JobLesson() {
  return (
    <LessonPage
      slug="brigada"
      title="Než podepíšeš brigádu"
      lead="Většina brigád běží na dohodu o provedení práce, zkráceně DPP. Je to jeden list papíru a rozhoduje o tom, kolik ti přijde a co ti kdo může udělat."
      quiz={[
        {
          q: "Na DPP si v prosinci vyděláš 12 500 Kč. Co se stane?",
          options: [
            "Nic, limit je až 12 501 Kč",
            "Strhnou ti sociální a zdravotní pojištění",
            "Zaplatíš pokutu",
          ],
          right: 1,
          why: "Pojistné se platí už od 12 500 Kč. Do 12 499 Kč ti zůstane všechno, když máš podepsané prohlášení.",
        },
        {
          q: "Šéf říká, že papíry podepíšete, až se osvědčíš. Co uděláš?",
          options: [
            "Nastoupím, je to běžné",
            "Začnu pracovat až s podepsanou dohodou",
            "Domluvím se po telefonu",
          ],
          right: 1,
          why: "Dohoda musí být písemně. Bez ní těžko dokážeš, kolik hodin ti dluží, a při úrazu máš problém.",
        },
        {
          q: "Bez podepsaného prohlášení ti strhli 15 %. Jsou ty peníze pryč?",
          options: ["Ano, daň je daň", "Ne, vrátí se přes daňové přiznání", "Vrátí je šéf na konci směny"],
          right: 1,
          why: "Od roku 2027 je to záloha. Když za rok vyděláš málo, stát ti ji po podání přiznání vrátí.",
        },
      ]}
      today={
        <p>
          Máš brigádu? Vyfoť si svoji dohodu a najdi v ní pět míst z téhle lekce. Nemáš ji doma? Požádej o
          kopii, máš na ni nárok.
        </p>
      }
    >
      <section className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <Contract />
        <div className="lg:pt-6">
          <h2 className="h2">Pět míst, kam se podívat</h2>
          <p className="lead mt-4">
            Klikni ve smlouvě na zvýrazněný text. Dvě z těch vět jsou v pořádku a tři ne.
          </p>
        </div>
      </section>
      <Lab
        title="Kolik ti z dohody přijde"
        intro="Zkus posunout odměnu z 12 499 na 12 500 Kč. Jedna koruna navíc tě připraví o skoro patnáct set."
      >
        <AgreementCalc />
      </Lab>
      <Block title="DPP, nebo DPČ">
        <p>
          <strong>DPP</strong> je na občasnou práci. U jedné firmy smíš za rok odpracovat nejvýš{" "}
          {CISLA.hodinyDpp} hodin. Hodí se na léto, soboty nebo inventuru.
        </p>
        <p>
          <strong>DPČ</strong> je na pravidelnou práci, v průměru nejvýš 20 hodin týdně. Pojistné se z ní
          platí už od {kc(CISLA.limitDpc)} měsíčně.
        </p>
        <p>
          U obou platí minimální hodinová mzda, v roce {CISLA.rok} je to 148,30 Kč. Nabídka „stovka na hodinu,
          jsi ještě student“ je proti zákonu.
        </p>
      </Block>
    </LessonPage>
  );
}

const CLAUSES = [
  {
    id: "misto",
    text: "Práce: obsluha pokladny, Plzeň, Americká 12.",
    ok: true,
    why: "V pořádku. Je jasné, co máš dělat a kde. Když po tobě chtějí něco jiného, máš se o co opřít.",
  },
  {
    id: "odmena",
    text: "Odměna činí 110 Kč za hodinu.",
    ok: false,
    why: `Málo. Minimální hodinová mzda je v roce ${CISLA.rok} 148,30 Kč a platí i pro studenty na dohodu.`,
  },
  {
    id: "zkouska",
    text: "První dva dny jsou na zkoušku a neplatí se.",
    ok: false,
    why: "Tohle nejde. Každá odpracovaná hodina se platí, i zaškolení. Zkoušku zadarmo zákon nezná.",
  },
  {
    id: "pokuta",
    text: "Za rozbité zboží strhne firma 500 Kč.",
    ok: false,
    why: "Firma ti nesmí jen tak dávat pokuty ani strhávat peníze z výplaty. Za škodu odpovídáš, jen když ji zaviníš a firma to prokáže.",
  },
  {
    id: "vypoved",
    text: "Výpovědní doba je 15 dní.",
    ok: true,
    why: "V pořádku, stejně to říká zákoník práce. Běží ode dne, kdy druhá strana výpověď dostane, a musí být písemně.",
  },
];

function Contract() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="rounded-xl border border-border bg-paper px-5 py-8 md:px-10 md:py-12">
      <p className="tight text-3xl leading-none md:text-4xl">Dohoda o provedení práce</p>
      <p className="small mt-2 text-muted">
        Vymyšlená smlouva, podobné věty se v těch skutečných ale objevují.
      </p>
      <ol className="mt-6 space-y-3 text-lg">
        {CLAUSES.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-expanded={open === c.id}
              onClick={() => setOpen(open === c.id ? null : c.id)}
              className="min-h-11 text-left"
            >
              <mark>{c.text}</mark>
            </button>
            {open === c.id && (
              <p
                className={`mt-2 border-l-2 py-2 pl-4 text-base ${c.ok ? "border-reserve" : "border-error"}`}
              >
                {c.why}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function AgreementCalc() {
  const [kind, setKind] = useState<Agreement>("dpp");
  const [gross, setGross] = useState(12_499);
  const [signed, setSigned] = useState(true);
  const p = agreementPay(kind, gross, signed);
  const insured = p.social > 0;
  const limit = kind === "dpp" ? CISLA.limitDpp : CISLA.limitDpc;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-6">
        <fieldset>
          <legend className="font-bold">Druh dohody</legend>
          <div className="mt-2 flex gap-2">
            {(["dpp", "dpc"] as const).map((k) => (
              <label
                key={k}
                className="flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-lg border border-muted px-5 font-bold has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2"
              >
                <input
                  type="radio"
                  name="dohoda"
                  className="sr-only"
                  checked={kind === k}
                  onChange={() => {
                    setKind(k);
                    setGross(k === "dpp" ? 12_499 : 4_999);
                  }}
                />
                {k === "dpp" ? "DPP" : "DPČ"}
              </label>
            ))}
          </div>
        </fieldset>
        <Slider
          id="odmena"
          label="Odměna za měsíc"
          value={gross}
          min={2_000}
          max={16_000}
          step={1}
          shown={kc(gross)}
          onChange={setGross}
        />
        <div className="flex flex-wrap gap-2">
          {[limit - 1, limit].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setGross(v)}
              className="tnum min-h-11 rounded-lg border border-muted px-4 font-bold hover:bg-ink hover:text-paper"
            >
              {kc(v)}
            </button>
          ))}
        </div>
        <Check
          label="Prohlášení poplatníka mám podepsané"
          note="Jen u jednoho zaměstnavatele."
          checked={signed}
          onChange={setSigned}
        />
      </div>
      <div className="panel self-start bg-paper p-6 md:p-8" aria-live="polite">
        <dl className="tnum space-y-2 text-lg">
          {[
            ["Odměna", kc(p.gross)],
            ["Pojistné", insured ? kc(-(p.social + p.health)) : "neplatíš"],
            ["Záloha na daň", p.tax ? kc(-p.tax) : "0 Kč díky slevě"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
            <dt className="font-bold">Na ruku</dt>
            <dd className="tight whitespace-nowrap text-3xl leading-none sm:text-5xl">
              <mark>{kc(p.net)}</mark>
            </dd>
          </div>
        </dl>
        <p className="mt-5">
          {insured
            ? `Jsi na hranici ${kc(limit)} nebo nad ní, proto se platí pojistné. Za ten měsíc ti stát ale započítá pojištění.`
            : `Do ${kc(limit - 1)} měsíčně se u jedné firmy pojistné neplatí.`}
          {!signed && " Zálohu 15 % můžeš dostat zpátky, když po konci roku podáš daňové přiznání."}
        </p>
      </div>
    </div>
  );
}
