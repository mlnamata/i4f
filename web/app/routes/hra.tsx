import { PageHero } from "../components/PageHero";
import { LESSON_PLAN } from "../content/site";
import { PAGES } from "../content/pages";
import { GAME_URL } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.hra);

const STEPS = [
  { title: "Rozděl výplatu", text: "Bydlení, život, zábava, rezerva, investice." },
  {
    title: "Přežij rok",
    text: "Každý rok přijde událost. Rozbitý mobil, půjčka „bez dokladů“, nová práce, propad trhu.",
  },
  {
    title: "Podívej se na skóre",
    text: "Finanční zdraví ukáže, co ti vyšlo a co tě stálo nejvíc peněz.",
  },
];

const MODES = [
  { title: "Junior", who: "9. třída", text: "Kapesné a brigáda, jeden rok po měsících. Bez registrace." },
  { title: "Standard", who: "SŠ a VŠ", text: "Plat, nájem, investice, úvěry a deset let života." },
  { title: "Liga", who: "Celé třídy", text: "Třída proti třídě. Nejlepší třídy jedou na I4F Summit." },
];

export default function Game() {
  return (
    <>
      <PageHero title="Prvních 10 let" lead="Hra o penězích, ve které můžeš chybovat. Na rozdíl od života.">
        {GAME_URL ? (
          <a href={GAME_URL} className="btn btn-lime">
            Hrát teď
          </a>
        ) : (
          <p className="font-semibold">Hru otevřeme na podzim 2027.</p>
        )}
      </PageHero>

      <section className="wrap section">
        <h2 className="h2">Jak se hraje</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden className="font-display text-5xl font-extrabold text-primary">
                {i + 1}
              </span>
              <h3 className="h3 mt-3">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section">
          <h2 className="h2">Režimy</h2>
          <ul className="mt-8 border-t border-border">
            {MODES.map((m) => (
              <li
                key={m.title}
                className="grid gap-x-8 gap-y-1 border-b border-border py-6 md:grid-cols-[1fr_1fr_2fr] md:items-baseline"
              >
                <h3 className="h3">{m.title}</h3>
                <p className="text-muted">{m.who}</p>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Pro učitele</h2>
        <p className="mt-5 max-w-prose">
          Hra se vejde do jedné vyučovací hodiny. Vytvořte kód třídy, žáci hrají v mobilu a vy vidíte
          výsledky třídy (bez jmen). Metodiku s otázkami do diskuze si stáhněte zdarma.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {GAME_URL && (
            <a href={`${GAME_URL}/#/ucitel`} className="btn btn-primary">
              Vytvořit kód třídy
            </a>
          )}
          <a href={LESSON_PLAN} className="btn btn-outline">
            Stáhnout metodiku (PDF)
          </a>
        </div>
        <p className="small mt-12 max-w-prose border-l-4 border-ink pl-4">
          Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
          minulosti nezaručují výnosy v budoucnu.
        </p>
      </section>
    </>
  );
}
