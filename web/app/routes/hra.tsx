import { newGame, scoreStandard } from "../../../minihra/engine/index.ts";
import { PageHero } from "../components/PageHero";
import { PlayLink } from "../components/PlayLink";
import { TryEvent } from "../components/TryEvent";
import { PAGES } from "../content/pages";
import { LESSON_PLAN } from "../content/site";
import { GAME_PATH, hasForms } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.hra);

const TURN = [
  { title: "Rozdělíš výplatu", text: "Nájem a jídlo jsou dané. O zbytku rozhoduješ ty." },
  { title: "Něco se stane", text: "Rozbitý mobil, kamarád s půjčkou, SMS od banky, nabídka lepší práce." },
  { title: "Pohne se trh", text: "Úroky se připíšou, investice povyrostou, nebo spadnou." },
];

const TONE_OF: Record<string, string> = {
  rezerva: "on-dark bg-reserve text-paper",
  investice: "bg-invest",
  jmeni: "bg-border",
  dluhy: "on-dark bg-ink text-paper",
  spokojenost: "bg-fun",
};
// Váhy se berou z pravidel hry, aby se s nimi web nikdy nerozešel.
const SCORE = scoreStandard(newGame({ seed: 1, career: "prace", housing: "rodice" })).parts;

const MODES = [
  {
    title: "Standard",
    who: "střední a vysoká škola",
    text: "Vybereš si práci nebo vysokou, bydlení a deset let rozhoduješ o výplatě, dluzích a investicích.",
  },
  {
    title: "Junior",
    who: "devátá třída",
    text: "Máš kapesné, v létě brigádu a rok na to našetřit 12 000 Kč. Hraje se po měsících.",
  },
  {
    title: "Liga",
    who: "celé třídy",
    text: "Učitel vytvoří kód a třída sbírá průměrné skóre. Nejlepší třídy mají přednost na I4F Summitu.",
  },
];

export default function Game() {
  return (
    <>
      <PageHero
        title="Prvních 10 let"
        lead="Je ti osmnáct a přišla první výplata. Rozděl ji, přežij deset let událostí a zjisti, kolik ti zůstane. Zdarma, v mobilu, bez instalace a bez registrace."
        photo="chodba"
      >
        <PlayLink className="btn btn-main">Spustit hru</PlayLink>
        <span>Jedna hra trvá asi čtvrt hodiny.</span>
      </PageHero>

      <section className="wrap sec">
        <h2 className="h2">Jeden rok, jedno kolo</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {TURN.map((t, i) => (
            <li key={t.title} className="border-t border-border pt-4">
              <h3 className="h3">
                {i + 1}. {t.title}
              </h3>
              <p className="mt-2 text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="h2">Zkus si jeden rok hned tady</h2>
            <p className="lead mt-5 max-w-lg">
              Čtyři z dvanácti událostí, které na tebe ve hře čekají. Na každou je víc odpovědí a ne vždycky
              je jedna správná.
            </p>
          </div>
          <div className="on-light self-start">
            <TryEvent />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap sec">
          <h2 className="h2 max-w-3xl">Škudlit nestačí. Skóre má pět částí.</h2>
          <div className="mt-8 flex overflow-hidden rounded-xl max-md:flex-col">
            {SCORE.map((s) => (
              <div
                key={s.key}
                style={{ flexGrow: s.max }}
                className={`basis-0 px-4 py-5 md:min-h-40 ${TONE_OF[s.key]}`}
              >
                <p className="font-bold">{s.label}</p>
                <p className="tight tnum mt-1 text-3xl leading-none md:text-4xl">{s.max}</p>
              </div>
            ))}
          </div>
          <p className="lead mt-6 max-w-prose">
            Dohromady sto bodů. Kdo deset let žije o rohlíku, přijde o body za spokojenost. Kdo všechno
            utratí, o ty ostatní.
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <h2 className="h2">Tři způsoby hraní</h2>
          <dl className="space-y-8">
            {MODES.map((m) => (
              <div key={m.title} className="grid gap-x-10 gap-y-1 sm:grid-cols-[1fr_2fr]">
                <dt>
                  <span className="h3 tight block ">{m.title}</span>
                  {m.who}
                </dt>
                <dd className="lead">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-border bg-mist">
        <div className="wrap sec grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="h2">Učíte? Máte hotovou hodinu.</h2>
          <div>
            <p className="lead">
              Třída hraje na mobilech, vy vedete rozbor. V metodice najdete časový plán, otázky k rozboru a
              seznam věcí, které ve hře nejsou jako doopravdy.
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
          </div>
        </div>
      </section>

      <p className="wrap py-10 text-muted">
        <span className="block max-w-prose">
          Hra používá vymyšlené produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
          minulosti nezaručují výnosy v budoucnu.
        </span>
      </p>
    </>
  );
}
