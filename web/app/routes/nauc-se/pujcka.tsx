import { useState } from "react";
import { kc, percent, plural } from "../../../../minihra/engine/format.ts";
import { Block, Lab, LessonPage, Slider } from "../../components/lekce/LessonPage";
import { PAGES } from "../../content/pages";
import { pageMeta } from "../../lib/seo";
import { payment, rpsn } from "../../lib/uver";

export const meta = () => pageMeta(PAGES.lekcePujcka);

export default function LoanLesson() {
  return (
    <LessonPage
      slug="pujcka"
      title="Půjčka, která stojí víc než mobil"
      lead="Pět tisíc do výplaty, peníze do deseti minut, jen 1 250 Kč navíc. Zní to jako drobné. Spočítáme si, co to je doopravdy."
      quiz={[
        {
          q: "Jaké číslo porovnáš u dvou půjček jako první?",
          options: ["Měsíční splátku", "RPSN", "Jak rychle peníze přijdou"],
          right: 1,
          why: "RPSN zahrnuje úrok i poplatky a je za rok, takže jde srovnat cokoli s čímkoli. Nízká splátka může jen znamenat, že splácíš déle.",
        },
        {
          q: "Včera jsi podepsal půjčku na mobil a už ti to nedává smysl. Co jde udělat?",
          options: [
            "Nic, podpis platí",
            "Do 14 dnů od smlouvy odstoupit a peníze vrátit",
            "Přestat platit, oni to pochopí",
          ],
          right: 1,
          why: "U spotřebitelského úvěru máš 14 dní na odstoupení bez udání důvodu. Vrátíš půjčené peníze a úrok za těch pár dní.",
        },
        {
          q: "Kamarád chce, aby ses mu zaručil za úvěr. Co podpisem slibuješ?",
          options: ["Že je spolehlivý", "Že dluh zaplatíš, když nebude platit on", "Nic, je to formalita"],
          right: 1,
          why: "Ručitel platí místo dlužníka se vším všudy, klidně i z vlastní výplaty přes exekuci.",
        },
      ]}
      today={
        <p>
          Najdi reklamu na rychlou půjčku a zkus v ní najít RPSN. Musí tam být, často je drobným písmem dole.
          Potom ji porovnej se spotřebitelským úvěrem v bance.
        </p>
      }
    >
      <Lab
        title="Zatoč časem a sleduj RPSN"
        intro="Půjčíš si 5 000 Kč a vrátíš je najednou i s poplatkem. Čím kratší doba, tím hůř to vychází."
      >
        <ShortLoan />
      </Lab>
      <Block title="Co přesně říká RPSN">
        <p>
          <strong>RPSN</strong> je roční procentní sazba nákladů. Do jednoho čísla sečte úrok, poplatky i
          povinné pojištění a přepočítá to na rok.
        </p>
        <p>
          Úrok 0 % může mít RPSN 30 %, když k němu patří poplatek za vedení a pojištění splátek. Proto se
          dívej na RPSN, a pak ještě na jednu věc: <strong>kolik zaplatíš celkem</strong>.
        </p>
      </Block>
      <Lab
        title="Mobil na splátky"
        intro="Stejný mobil za 18 000 Kč. Změň sazbu a počet splátek a sleduj, o kolik ho přeplatíš."
      >
        <Instalments />
      </Lab>
      <Block title="Když nestíháš splácet">
        <p>
          <strong>1. Ozvi se dřív, než splátku vynecháš.</strong> Banka i dodavatel energií umí splátky
          odložit nebo rozložit. Po měsíci mlčení už mluvíš s vymahačem.
        </p>
        <p>
          <strong>2. Neplať půjčku další půjčkou.</strong> Takhle vzniká většina pastí.
        </p>
        <p>
          <strong>3. Jdi do bezplatné poradny.</strong> Zdarma radí{" "}
          <a className="link" href="https://www.clovekvtisni.cz">
            Člověk v tísni
          </a>
          ,{" "}
          <a className="link" href="https://www.financnitisen.cz">
            Poradna při finanční tísni
          </a>{" "}
          nebo{" "}
          <a className="link" href="https://www.obcanskeporadny.cz">
            občanské poradny
          </a>
          . Kdo za radu s dluhy chce peníze předem, tomu se vyhni.
        </p>
        <p>
          V exekuci je v Česku 586 tisíc lidí, zhruba každý šestnáctý dospělý. Spousta z nich začínala
          neotevřeným dopisem kvůli pár stovkám. Otvírej poštu a datovku.
        </p>
      </Block>
    </LessonPage>
  );
}

function ShortLoan() {
  const [days, setDays] = useState(30);
  const [fee, setFee] = useState(1_250);
  const rate = rpsn(5_000, fee, days);
  // Sloupce jsou ve stejném měřítku, plná výška je RPSN 1 500 %.
  const height = Math.min(100, (rate / 15) * 100);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="space-y-6">
        <Slider
          id="dny"
          label="Vrátíš za"
          value={days}
          min={7}
          max={365}
          step={1}
          shown={plural(days, "den", "dny", "dní")}
          onChange={setDays}
        />
        <Slider
          id="poplatek"
          label="Poplatek"
          value={fee}
          min={100}
          max={2_500}
          step={50}
          shown={kc(fee)}
          onChange={setFee}
        />
        <p className="text-lg">
          Vrátíš <strong>{kc(5_000 + fee)}</strong>. Kdyby sis takhle půjčoval celý rok pořád dokola, zaplatíš
          na poplatcích {kc((fee * 365) / days)}.
        </p>
      </div>
      <div className="flex h-80 items-end gap-3 border-b-4 border-ink md:h-[28rem] md:gap-6">
        {[
          { label: "Úvěr v bance", value: 0.1, h: 0.7, tone: "bg-reserve", text: "kolem 10 %" },
          { label: "Kreditka", value: 0.25, h: 1.7, tone: "bg-ink", text: "kolem 25 %" },
          { label: "Tahle půjčka", value: rate, h: height, tone: "bg-error", text: rpsnText(rate) },
        ].map((b) => (
          <div key={b.label} className="flex h-full flex-1 flex-col justify-end">
            <p className="leading-tight">{b.label}</p>
            <p className={`huge tnum mb-3 mt-1 ${b.h > 2 ? "text-5xl md:text-8xl" : "text-2xl md:text-3xl"}`}>
              {b.text}
            </p>
            <div className={b.tone} style={{ height: `${Math.max(1, b.h) * 0.62}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const rpsnText = (rate: number) =>
  rate > 100
    ? "přes 10 000 %"
    : percent(Math.round(rate * 100) / 100).replace(/(\d)(?=(\d{3})+\D)/g, "$1\u00a0");

function Instalments() {
  const [rate, setRate] = useState(25);
  const [months, setMonths] = useState(24);
  const monthly = payment(18_000, rate / 100, months);
  const extra = monthly * months - 18_000;
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="space-y-6">
        <Slider
          id="rpsn"
          label="RPSN"
          value={rate}
          min={0}
          max={60}
          step={1}
          shown={percent(rate / 100)}
          onChange={setRate}
        />
        <Slider
          id="splatky"
          label="Počet splátek"
          value={months}
          min={3}
          max={48}
          step={1}
          shown={plural(months, "měsíc", "měsíce", "měsíců")}
          onChange={setMonths}
        />
      </div>
      <div aria-live="polite">
        <div className="flex h-32 text-xl text-paper">
          <div className="flex items-end bg-ink p-3" style={{ flexGrow: 18_000, flexBasis: 0 }}>
            <span>
              Mobil <strong className="tnum">{kc(18_000)}</strong>
            </span>
          </div>
          <div className="bg-error" style={{ flexGrow: extra, flexBasis: 0 }} />
        </div>
        <p className="lead mt-5">
          Splátka <strong className="tnum">{kc(monthly)}</strong> měsíčně vypadá snesitelně. Dohromady ale
          mobil přeplatíš o{" "}
          <mark className="huge tnum mt-3 block w-fit whitespace-nowrap bg-paper !px-4 !py-3 text-6xl md:text-8xl">
            {kc(extra)}
          </mark>
        </p>
        <p className="mt-3">
          Kdybys stejnou splátku odkládal stranou, máš na něj za{" "}
          {plural(Math.ceil(18_000 / monthly), "měsíc", "měsíce", "měsíců")} bez úroku.
        </p>
      </div>
    </div>
  );
}
