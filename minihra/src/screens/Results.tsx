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
import { Page, Step } from "../components/Screen";
import { WealthChart } from "../components/WealthChart";
import { submitGame } from "../lib/api";
import { hasBackend } from "../lib/config";
import { GOALS } from "../lib/goals";
import { lessonFor } from "../lib/lessons";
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
    <Page
      header={
        <Bar>
          <a href="/" className="link inline-flex min-h-11 items-center">
            Web I4F
          </a>
        </Bar>
      }
    >
      <Step title={result.rating}>
        {/* Žlutý pruh přes celou šířku obrazovky, i když je obsah užší. */}
        <p className="on-brand mt-6 flex items-end gap-5 rounded-xl bg-brand p-6 text-onbrand sm:p-8">
          <span className="tight tnum text-[6.5rem] leading-[0.8] text-figure sm:text-[8.5rem]">
            {result.score}
          </span>
          <span className="max-w-40 pb-0.5 text-lg leading-tight">ze 100 bodů finančního zdraví</span>
        </p>
        <Saved log={log} />
        <Parts result={result} />
        {log.mode === "standard" ? <StandardReview log={log} /> : <JuniorReview log={log} result={result} />}

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
          <a className="btn btn-line" href="/summit">
            Chci na I4F Summit
          </a>
        </div>
        {shareFailed && (
          <p role="alert" className="mt-3 text-error">
            Obrázek se nepodařilo vytvořit. Udělej si snímek obrazovky.
          </p>
        )}
        <p className="mt-10 max-w-prose small text-muted">
          Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
          minulosti nezaručují výnosy v budoucnu.
        </p>
      </Step>
    </Page>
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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-[1.75rem] sm:text-3xl">{title}</h2>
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
              <span className="font-bold">{p.label}</span>
              <span className="tnum text-muted">
                {Math.round(p.points)} z {p.max}
              </span>
            </div>
            {/* Délka dráhy odpovídá váze složky, takže pruhy jdou porovnat mezi sebou. */}
            <div
              className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-border"
              style={{ width: `${p.max * 2}%` }}
            >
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
  return (
    <li className="border-b border-border py-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg">{insight.title}</h3>
        <span className={`tnum whitespace-nowrap tight text-xl ${gain ? "text-reserve" : "text-error"}`}>
          {gain ? "+" : ""}
          {kc(insight.impact)}
        </span>
      </div>
      <p className="mt-1 text-muted">
        {insight.year ? `${insight.year}. rok: ` : "Celá hra: "}
        {insight.chosen}. Porovnáno s volbou „{insight.alternative}“.{" "}
        <a href={`/nauc-se/${lesson.slug}`} className="link text-ink">
          Lekce {lesson.title}
        </a>
      </p>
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
        <Section title="Tři největší rozhodnutí">
          <p className="max-w-prose">
            O kolik se změnilo jmění na konci hry proti tomu, kdyby padla jiná volba.
          </p>
          <ul className="mt-2">
            {insights.map((i) => (
              <InsightRow key={`${i.year}-${i.title}`} insight={i} />
            ))}
          </ul>
        </Section>
      )}
      <Section title="Tvoje jmění rok po roce">
        <WealthChart mine={state.history} balanced={balanced} />
      </Section>
      <Section title={`A co ve ${STANDARD.startAge + STANDARD.projectionYears}?`}>
        <p className="max-w-prose">
          Kdybys peníze dělil pořád stejně a nepřišla žádná další událost, bude tvoje jmění{" "}
          <strong className="tnum whitespace-nowrap">{kc(later)}</strong> v dnešních cenách.
          {log.career === "vs" && " Právě v delším horizontu se vyplácí vyšší plat po vysoké."}
        </p>
      </Section>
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
          <li key={t} className="rounded-lg bg-mist px-4 py-3">
            {t}
          </li>
        ))}
      </ul>
    </Section>
  );
}
