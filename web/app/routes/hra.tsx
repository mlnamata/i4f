import { PageHero } from "../components/PageHero";
import { TryEvent } from "../components/TryEvent";
import { PAGES } from "../content/pages";
import { LESSON_PLAN } from "../content/site";
import { GAME_URL } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.hra);

const MODES = [
  {
    title: "Junior",
    who: "devátá třída",
    text: "Máš kapesné, v létě brigádu a rok na to našetřit 12 000 Kč. Hraje se po měsících.",
  },
  {
    title: "Standard",
    who: "střední a vysoká",
    text: "Vybereš si práci nebo vysokou, bydlení a pak deset let rozhoduješ o výplatě, dluzích a investicích.",
  },
  {
    title: "Liga",
    who: "celé třídy",
    text: "Učitel vytvoří kód, třída hraje a sbírá průměrné skóre. Nejlepší třídy pojedou na I4F Summit.",
  },
];

export default function Game() {
  return (
    <>
      <PageHero
        tone="green"
        title="Prvních 10 let"
        lead="Je ti osmnáct a přišla první výplata. Rozděl ji, přežij deset let událostí a zjisti, kolik ti zůstane."
      >
        {GAME_URL ? (
          <a href={GAME_URL} className="btn btn-main">
            Spustit hru
          </a>
        ) : (
          <p className="lead font-bold">Hru otevřeme na podzim 2027.</p>
        )}
      </PageHero>

      <section className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="h2">Jeden rok, jedno kolo</h2>
          <p className="lead mt-5">
            Na začátku roku rozdělíš, co zbylo po nájmu a jídle. Pak přijde událost, třeba rozbitý
            mobil nebo půjčka bez dokladů. Nakonec se pohne trh a připíšou se úroky.
          </p>
          <p className="mt-4">
            Po desátém roce dostaneš skóre od 0 do 100. Skládá se z rezervy, investic, jmění, dluhů a
            spokojenosti, takže se nedá vyhrát tím, že jen šetříš.
          </p>
        </div>
        <div className="self-start border-[12px] border-green">
          <TryEvent />
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <h2 className="h2">Tři režimy</h2>
          <dl className="mt-10 space-y-8">
            {MODES.map((m) => (
              <div key={m.title} className="grid gap-x-10 gap-y-1 md:grid-cols-[1fr_2fr]">
                <dt className="h3 tight">
                  {m.title}
                  <span className="block text-lg font-normal [font-stretch:100%]">{m.who}</span>
                </dt>
                <dd className="lead max-w-prose">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-pink">
        <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 className="h2">Učíte? Hra vyplní jednu hodinu.</h2>
          <div>
            <p className="lead">
              Napíšete na tabuli kód třídy, žáci hrají na mobilech a vy pak vidíte souhrn za celou
              třídu. Jména ani přezdívky se vám nezobrazí. V metodice najdete časový plán a otázky do
              diskuze.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href={LESSON_PLAN} className="btn btn-main">
                Stáhnout metodiku (PDF)
              </a>
              {GAME_URL && (
                <a href={`${GAME_URL}/#/ucitel`} className="link inline-flex min-h-11 items-center font-bold">
                  Vytvořit kód třídy
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <p className="wrap small py-10 text-muted">
        <span className="block max-w-prose">
          Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
          minulosti nezaručují výnosy v budoucnu.
        </span>
      </p>
    </>
  );
}
