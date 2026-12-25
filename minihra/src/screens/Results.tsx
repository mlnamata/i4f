import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  balancedHistory,
  biggestDecisions,
  JUNIOR,
  kc,
  projection,
  replayJunior,
  replayStandard,
  STANDARD,
  type GameLog,
  type GameResult,
  type Insight,
  type JuniorLog,
  type StandardLog,
} from "../../engine/index.ts";
import { Bar } from "../components/Bar";
import { Obrazek } from "../components/Obrazek";
import { Shell, Split, Step } from "../components/Screen";
import { WealthChart } from "../components/WealthChart";
import { submitGame } from "../lib/api";
import { hasBackend } from "../lib/config";
import { GOALS } from "../lib/goals";
import { lessonFor } from "../lib/lessons";
import { UDALOST, vysledek } from "../lib/obrazky";
import { shareResult } from "../lib/share";
import { loadClass } from "../lib/storage";

interface Props {
  log: GameLog;
  onAgain: () => void;
}

export function Results({ log, onAgain }: Props) {
  const result = useMemo(
    () => (log.mode === "standard" ? replayStandard(log).result : replayJunior(log).result),
    [log],
  );
  const [shareFailed, setShareFailed] = useState(false);

  return (
    <Shell
      header={
        <Bar>
          <a href="/" className="link inline-flex min-h-11 items-center font-bold">
            Web I4F
          </a>
        </Bar>
      }
    >
      <Split vec={vysledek(result.score)}>
        <Step title={result.rating}>
          <p className="mt-5 flex items-end gap-4">
            <span className="huge tnum text-[9rem] sm:text-[13rem]">{result.score}</span>
            <span className="max-w-36 pb-1 text-xl font-bold leading-tight sm:pb-3">
              ze 100 bodů finančního zdraví
            </span>
          </p>
          <Saved log={log} />
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" className="btn btn-main" onClick={onAgain}>
              Hrát znovu
            </button>
            <button
              type="button"
              className="btn btn-line"
              onClick={() =>
                shareResult(result, log.mode).then(
                  () => setShareFailed(false),
                  () => setShareFailed(true),
                )
              }
            >
              Sdílet výsledek
            </button>
          </div>
          {shareFailed && (
            <p role="alert" className="mt-3 font-bold">
              Obrázek se nepodařilo vytvořit. Udělej si snímek obrazovky.
            </p>
          )}
        </Step>
      </Split>
      <div className="mx-auto grid w-full max-w-6xl gap-x-16 px-4 pb-14 sm:px-8 lg:grid-cols-2">
        {log.mode === "standard" ? <StandardReview log={log} /> : <JuniorReview log={log} result={result} />}
        <Parts result={result} />
      </div>
      <div className="on-brand bg-brand text-onbrand">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-5xl sm:text-6xl">Zeptej se někoho, kdo to dělá</h2>
            <p className="mt-3 max-w-xl text-lg">
              Na I4F Summitu si sedneš k jednomu stolu s lidmi z vedení bank a firem. Vstup je zdarma.
            </p>
          </div>
          <a className="btn btn-main shrink-0" href="/summit">
            Chci na I4F Summit
          </a>
        </div>
      </div>
      <p className="small mx-auto w-full max-w-6xl px-4 py-6 text-muted sm:px-8">
        Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z minulosti
        nezaručují výnosy v budoucnu.
      </p>
    </Shell>
  );
}

/** Odeslání výsledku na server. Každá dohraná hra se pošle jednou. */
const sent = new WeakMap<GameLog, Promise<void>>();

function Saved({ log }: { log: GameLog }) {
  const klass = loadClass();
  const [status, setStatus] = useState<"sending" | "saved" | "failed">("sending");
  useEffect(() => {
    if (!hasBackend) return;
    let active = true;
    const promise = sent.get(log) ?? submitGame(log, klass);
    sent.set(log, promise);
    promise.then(
      () => active && setStatus("saved"),
      () => active && setStatus("failed"),
    );
    return () => {
      active = false;
    };
  }, [log, klass]);

  if (!hasBackend || !klass) return null;
  return (
    <p role="status" className="mt-4 small">
      {status === "sending" && `Ukládám výsledek pro třídu ${klass.code}…`}
      {status === "saved" && `Výsledek je uložený pro třídu ${klass.code}.`}
      {status === "failed" && "Výsledek se nepodařilo uložit. Ukaž učiteli tuhle obrazovku."}
    </p>
  );
}

function Section({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className={`mt-12 ${wide ? "lg:col-span-2" : ""}`}>
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Parts({ result }: { result: GameResult }) {
  return (
    <Section title="Z čeho se skóre skládá">
      <ul className="space-y-4">
        {result.parts.map((p) => (
          <li key={p.key}>
            <div className="flex justify-between gap-4">
              <span className="tight text-2xl leading-none">{p.label}</span>
              <span className="tnum">
                {Math.round(p.points)} z {p.max}
              </span>
            </div>
            {/* Délka dráhy odpovídá váze složky, takže pruhy jdou porovnat mezi sebou. */}
            <div className="mt-1.5 h-4 overflow-hidden bg-mark" style={{ width: `${p.max * 2}%` }}>
              <div className="h-full bg-brand" style={{ width: `${(p.points / p.max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function InsightRow({ insight }: { insight: Insight }) {
  const gain = insight.impact > 0;
  const lesson = lessonFor(insight.event);
  const vec = insight.event ? UDALOST[insight.event] : "obalky";
  return (
    <li className="flex flex-col overflow-hidden rounded-lg bg-mark">
      <span className="block aspect-[3/2] overflow-hidden">
        <Obrazek vec={vec} sizes="(min-width: 640px) 33vw, 100vw" />
      </span>
      <div className="flex grow flex-col p-5">
        <h3 className="text-2xl">{insight.title}</h3>
        <p className={`huge tnum mt-2 text-5xl ${gain ? "text-reserve" : "text-error"}`}>
          {gain ? "+" : ""}
          {kc(insight.impact)}
        </p>
        <p className="mt-3 leading-snug">
          {insight.year ? `${insight.year}. rok: ` : "Celá hra: "}
          {insight.chosen}. Porovnáno s volbou „{insight.alternative}“.
        </p>
        <a
          href={`/nauc-se/${lesson.slug}`}
          className="link mt-auto inline-flex min-h-11 items-end pt-2 font-bold"
        >
          Lekce {lesson.title}
        </a>
      </div>
    </li>
  );
}

function StandardReview({ log }: { log: StandardLog }) {
  const { insights, balanced, state, later } = useMemo(() => {
    const { state } = replayStandard(log);
    return {
      state,
      insights: biggestDecisions(log),
      balanced: balancedHistory(log),
      later: projection(state, log),
    };
  }, [log]);
  return (
    <>
      {insights.length > 0 && (
        <Section wide title="Tři největší rozhodnutí">
          <p className="max-w-prose">
            O kolik se změnilo jmění na konci hry proti tomu, kdyby padla jiná volba.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {insights.map((i) => (
              <InsightRow key={`${i.year}-${i.title}`} insight={i} />
            ))}
          </ul>
        </Section>
      )}
      <Section title="Tvoje jmění rok po roce">
        <WealthChart mine={state.history} balanced={balanced} />
      </Section>
      <section className="on-dark mt-12 flex flex-col overflow-hidden rounded-lg bg-reserve text-paper">
        <span className="block aspect-[2/1] overflow-hidden">
          <Obrazek vec="hodiny" sizes="(min-width: 1024px) 50vw, 100vw" />
        </span>
        <div className="p-6 pt-3 sm:p-8 sm:pt-4">
          <h2 className="text-4xl sm:text-5xl">{`A co ve ${STANDARD.startAge + STANDARD.projectionYears}?`}</h2>
          <p className="huge tnum mt-3 whitespace-nowrap text-6xl text-fun sm:text-7xl">{kc(later)}</p>
          <p className="mt-4 text-lg leading-snug">
            Tolik to bude v dnešních cenách, když budeš peníze dělit pořád stejně a nepřijde žádná další
            událost.
            {log.career === "vs" && " Právě v delším horizontu se vyplácí vyšší plat po vysoké."}
          </p>
        </div>
      </section>
    </>
  );
}

function JuniorReview({ log, result }: { log: JuniorLog; result: GameResult }) {
  const goal = GOALS[log.goal].accusative;
  const rest = result.netWorth - JUNIOR.goal;
  const tips = [
    rest >= 0
      ? `Na ${goal} máš a ${kc(rest)} ti zbylo navíc. Nech si je jako rezervu.`
      : `Na ${goal} chybí ${kc(-rest)}. Stačilo by odkládat každý měsíc o ${kc(Math.ceil(-rest / 12 / 10) * 10)} víc.`,
    log.place === "ucet"
      ? "Úrok na účtu přidal jen pár korun. Za rok nehraje velkou roli, za deset let už ano."
      : "V prasátku peníze nerostou. Spořicí účet by přidal pár korun a nikdo ho neztratí v autobuse.",
    result.happiness < 30
      ? "Šetřit úplně na všem dlouho nevydržíš. Nech si každý měsíc něco pro radost."
      : result.debt > 0
        ? "Dluh u rodičů nemá úrok, ale banka by si ho naúčtovala. Rezerva tě toho ušetří."
        : "Nemáš dluh a spokojenost ti nespadla. Tenhle rozpočet se dá udržet i další rok.",
  ];
  return (
    <Section title="Co si z toho vzít">
      <ul className="max-w-prose space-y-3">
        {tips.map((t) => (
          <li key={t} className="rounded-lg bg-mark px-5 py-4 text-lg leading-snug">
            {t}
          </li>
        ))}
      </ul>
    </Section>
  );
}
