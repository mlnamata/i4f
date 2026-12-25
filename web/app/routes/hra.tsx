import { newGame, scoreStandard } from "../../../minihra/engine/index.ts";
import { Dlazdice, Zed } from "../components/Dlazdice";
import { Pruh } from "../components/Obrazek";
import { PlayLink } from "../components/PlayLink";
import { Ruka } from "../components/Ruka";
import { TryEvent } from "../components/TryEvent";
import { PAGES } from "../content/pages";
import { LESSON_PLAN } from "../content/site";
import { GAME_PATH, hasForms } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.hra);

const TURN = [
  { vec: "obalky", title: "Rozdělíš výplatu", text: "Nájem a jídlo jsou dané. O zbytku rozhoduješ ty." },
  {
    vec: "mobil",
    title: "Něco se stane",
    text: "Rozbitý mobil, kamarád s půjčkou, SMS od banky, nabídka lepší práce.",
  },
  { vec: "draha", title: "Pohne se trh", text: "Úroky se připíšou, investice povyrostou, nebo spadnou." },
] as const;

const TONE_OF: Record<string, string> = {
  rezerva: "on-dark bg-reserve text-paper",
  investice: "bg-invest",
  jmeni: "bg-mark",
  dluhy: "on-dark bg-ink text-paper",
  spokojenost: "bg-fun",
};
// Váhy se berou z pravidel hry, aby se s nimi web nikdy nerozešel.
const SCORE = scoreStandard(newGame({ seed: 1, career: "prace", housing: "rodice" })).parts;

const MODES = [
  {
    vec: "doma",
    title: "Standard",
    who: "střední a vysokou školu",
    text: "Vybereš si práci nebo vysokou, bydlení a deset let rozhoduješ o výplatě, dluzích a investicích.",
  },
  {
    vec: "prasatko",
    title: "Junior",
    who: "devátou třídu",
    text: "Máš kapesné, v létě brigádu a rok na to našetřit 12 000 Kč. Hraje se po měsících.",
  },
  {
    vec: "ninja",
    title: "Liga",
    who: "celé třídy",
    text: "Učitel vytvoří kód a třída sbírá průměrné skóre. Nejlepší třídy mají přednost na I4F Summitu.",
  },
] as const;

export default function Game() {
  return (
    <>
      <section className="on-brand overflow-hidden bg-brand text-onbrand">
        <div className="wrap grid gap-x-12 lg:grid-cols-[7fr_5fr]">
          <div className="pt-10 md:pt-16 lg:self-center lg:pb-20">
            <h1 className="huge text-[clamp(5.4rem,15vw,14.5rem)] uppercase !leading-[0.92]">
              Prvních 10&nbsp;let
            </h1>
            <p className="lead mt-7 max-w-xl">
              Je ti osmnáct a přišla první výplata. Rozděl ji, přežij deset let událostí a zjisti, kolik ti
              zůstane. Zdarma, v mobilu, bez instalace a bez registrace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink className="btn btn-main">Spustit hru</PlayLink>
              <span className="text-lg">Jedna hra trvá asi čtvrt hodiny.</span>
            </div>
          </div>
          <Ruka
            first
            className="mx-auto -mb-10 mt-8 w-full max-w-md self-end lg:-mb-24 lg:mt-14 lg:max-w-none"
          />
        </div>
      </section>

      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Jeden rok, jedno kolo</h2>
        <Zed cols={3} ordered>
          {TURN.map((t, i) => (
            <Dlazdice key={t.title} vec={t.vec} title={`${i + 1}. ${t.title}`}>
              {t.text}
            </Dlazdice>
          ))}
        </Zed>
      </section>

      <section>
        <div className="wrap pb-10 pt-16 md:pb-14 md:pt-24">
          <h2 className="h2">Zkus si jeden rok hned tady</h2>
          <p className="lead mt-4 max-w-2xl">
            Čtyři z dvanácti událostí, které na tebe ve hře čekají. Na každou je víc odpovědí a ne vždycky je
            jedna správná.
          </p>
        </div>
        <TryEvent />
      </section>

      <section className="bg-paper">
        <div className="wrap pb-8 pt-16 md:pb-12 md:pt-24">
          <h2 className="h2">Škudlit nestačí. Skóre má pět částí.</h2>
          <p className="lead mt-4 max-w-2xl">
            Dohromady sto bodů. Kdo deset let žije o rohlíku, přijde o body za spokojenost. Kdo všechno
            utratí, o ty ostatní.
          </p>
        </div>
        <div className="flex max-md:flex-col">
          {SCORE.map((s) => (
            <div
              key={s.key}
              style={{ flexGrow: s.max }}
              className={`flex basis-0 justify-between gap-4 px-4 py-4 max-md:items-center md:min-h-72 md:flex-col md:px-4 lg:px-6 md:py-6 ${TONE_OF[s.key]}`}
            >
              <p className="tight text-2xl lg:text-3xl">{s.label}</p>
              <p className="huge tnum text-7xl md:text-[clamp(5rem,9.5vw,8.5rem)]">{s.max}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="h2 wrap pb-10 pt-16 md:pb-14 md:pt-24">Tři způsoby hraní</h2>
        <Zed cols={3}>
          {MODES.map((m) => (
            <Dlazdice key={m.title} vec={m.vec} title={m.title}>
              <strong className="block">Pro {m.who}.</strong> {m.text}
            </Dlazdice>
          ))}
        </Zed>
      </section>

      <Pruh vec="lavice" flip>
        <h2 className="h2">Učíte? Máte hotovou hodinu.</h2>
        <p className="lead mt-5 max-w-xl">
          Třída hraje na mobilech, vy vedete rozbor. V metodice najdete časový plán, otázky k rozboru a seznam
          věcí, které ve hře nejsou jako doopravdy.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={LESSON_PLAN} className="btn btn-main">
            Stáhnout metodiku (PDF)
          </a>
          {hasForms && (
            <a
              href={`${GAME_PATH}#/ucitel`}
              className="link inline-flex min-h-11 items-center text-lg font-bold"
            >
              Vytvořit kód třídy
            </a>
          )}
        </div>
      </Pruh>

      <p className="wrap py-10">
        <span className="block max-w-prose">
          Hra používá vymyšlené produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
          minulosti nezaručují výnosy v budoucnu.
        </span>
      </p>
    </>
  );
}
