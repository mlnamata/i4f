import { useState } from "react";
import {
  applyAllocation,
  applyEvent,
  closeYear,
  currentEvent,
  endOfYear,
  funEffect,
  kc,
  monthlyCosts,
  netWorth,
  newGame,
  percent,
  SCENARIOS,
  splitFree,
  STANDARD,
  totalDebt,
  type GameState,
  type Outcome,
  type StandardLog,
  type StandardSetup,
  type YearDecision,
} from "../../engine/index.ts";
import { EventCard } from "../components/EventCard";
import { Bar } from "../components/Bar";
import { MoneySlider } from "../components/MoneySlider";
import { Progress, Shell, Split, Stats, Step } from "../components/Screen";
import { SEGMENT, Strip } from "../components/Strip";
import { UDALOST } from "../lib/obrazky";
import { shift, type Shares } from "../lib/shares";

interface Props {
  setup: StandardSetup;
  saved: YearDecision[];
  onQuit: () => void;
  onProgress: (decisions: YearDecision[]) => void;
  onDone: (log: StandardLog) => void;
}

export function resumeStandard(setup: StandardSetup, saved: YearDecision[]): GameState {
  let s = newGame(setup);
  for (const d of saved) s = endOfYear(applyEvent(applyAllocation(s, d), d.choice).state);
  return s;
}

export function StandardGame({ setup, saved, onQuit, onProgress, onDone }: Props) {
  const [game, setGame] = useState(() => resumeStandard(setup, saved));
  const [decisions, setDecisions] = useState(saved);
  const [shares, setShares] = useState<Shares>(() => {
    const last = saved.at(-1);
    return last
      ? { fun: last.fun, invest: last.invest, reserve: 100 - last.fun - last.invest }
      : { fun: 30, reserve: 40, invest: 30 };
  });
  const [outcome, setOutcome] = useState<(Outcome & { choice: string }) | null>(null);
  const [closing, setClosing] = useState(false);

  const year = game.year + 1;
  const costs = monthlyCosts(game);
  const months = game.reserve / (costs.housing + costs.living);

  function choose(id: string) {
    const out = applyEvent(game, id);
    setOutcome({ ...out, choice: id });
    setGame(out.state);
  }

  function nextYear() {
    const done = [...decisions, { fun: shares.fun, invest: shares.invest, choice: outcome!.choice }];
    setDecisions(done);
    onProgress(done);
    if (year === STANDARD.years) return onDone({ mode: "standard", ...setup, years: done });
    setGame(endOfYear(game));
    setOutcome(null);
    setClosing(false);
  }

  return (
    <Shell
      header={
        <>
          <Bar>
            <span className="flex items-center gap-5">
              <p className="tnum small">
                Rok {year} z {STANDARD.years}, je ti {STANDARD.startAge + game.year}
              </p>
              <button type="button" className="link small min-h-11" onClick={onQuit}>
                Odejít
              </button>
            </span>
          </Bar>
          <div className="mt-2">
            <Progress now={year} total={STANDARD.years} label="Průběh hry" />
          </div>
          <Stats
            items={[
              { label: "Rezerva", value: `${kc(game.reserve)}` },
              { label: "Investice", value: kc(game.etf + game.pension) },
              { label: "Dluh", value: kc(totalDebt(game)), alert: totalDebt(game) > 0 },
              { label: "Spokojenost", value: `${game.happiness} ze 100` },
            ]}
          />
        </>
      }
    >
      {game.phase === "allocate" && (
        <Allocate
          key={`a${year}`}
          game={game}
          shares={shares}
          months={months}
          onChange={setShares}
          onConfirm={() => setGame(applyAllocation(game, shares))}
        />
      )}
      {(game.phase === "event" || (game.phase === "summary" && !closing)) && (
        <EventCard
          key={`e${year}`}
          vec={UDALOST[currentEvent(game).id]}
          round={game.year}
          title={currentEvent(game).title}
          text={currentEvent(game).text(game)}
          choices={currentEvent(game).choices.map((c) => ({
            ...c,
            blocked: outcome ? null : (c.blocked?.(game) ?? null),
          }))}
          outcome={outcome}
          next="Uzavřít rok"
          onChoose={choose}
          onNext={() => setClosing(true)}
        />
      )}
      {closing && <YearEnd key={`y${year}`} game={game} onNext={nextYear} />}
    </Shell>
  );
}

function Allocate(props: {
  game: GameState;
  shares: Shares;
  months: number;
  onChange: (s: Shares) => void;
  onConfirm: () => void;
}) {
  const { game, shares, onChange } = props;
  const b = game.budget;
  const split = splitFree(b.free, shares);
  const costs = monthlyCosts(game);
  const reserveMonths = (game.reserve + split.reserve) / (costs.housing + costs.living);
  const mood = funEffect(split.fun, b.income);
  const set = (key: keyof Shares) => (value: number) => onChange(shift(shares, key, value));

  const strip = (
    <Strip
      label="Roční příjem"
      segments={[
        {
          key: "costs",
          label: "Výdaje",
          value: Math.min(b.housing + b.living, b.income),
          className: SEGMENT.costs,
        },
        { key: "payments", label: "Splátky", value: b.payments, className: SEGMENT.payments },
        { key: "pension", label: "Penzijko", value: b.pension, className: SEGMENT.pension },
        { key: "fun", label: "Zábava", value: split.fun, className: SEGMENT.fun },
        { key: "reserve", label: "Rezerva", value: split.reserve, className: SEGMENT.reserve },
        { key: "invest", label: "Investice", value: split.invest, className: SEGMENT.invest },
      ]}
    />
  );
  const story = `${
    b.shortfall > 0
      ? `Na bydlení a běžný život to nestačí, chybí ${kc(b.shortfall)}. Co nepokryje rezerva, jde do dluhu s úrokem ${percent(STANDARD.debtRate)}.`
      : `Bydlení a běžný život spolknou ${kc(b.housing + b.living)}.${b.payments > 0 ? ` Dalších ${kc(b.payments)} šlo na splátky.` : ""}${b.pension > 0 ? ` Na penzijko odešlo ${kc(b.pension)}.` : ""}`
  } ${b.free > 0 ? `Rozděl zbylých ${kc(b.free)} do tří obálek.` : b.shortfall > 0 ? "" : "Letos nezbylo nic."}`;

  if (b.free <= 0)
    return (
      <Split vec="prazdna">
        <Step title={`Za rok vyděláš ${kc(b.income)}`}>
          <p className="mt-4 text-xl leading-snug">{story}</p>
          <div className="mt-6 rounded-lg bg-paper p-1.5">{strip}</div>
          <button type="button" className="btn btn-main mt-7 w-full sm:w-auto" onClick={props.onConfirm}>
            Pokračovat
          </button>
        </Step>
      </Split>
    );

  return (
    <div className="flex-1 bg-mark">
      <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 sm:py-9">
        <Step title={`Za rok vyděláš ${kc(b.income)}`}>
          <p className="mt-3 max-w-prose text-lg leading-snug">{story}</p>
          <div className="mt-5">{strip}</div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-10">
            <MoneySlider
              id="fun"
              label="Zábava"
              value={shares.fun}
              amount={split.fun}
              note={
                mood > 0
                  ? `Spokojenost +${mood}`
                  : `Méně než ${percent(STANDARD.fun.low)} příjmu, spokojenost −${-mood}`
              }
              onChange={set("fun")}
            />
            <MoneySlider
              id="reserve"
              label="Rezerva"
              value={shares.reserve}
              amount={split.reserve}
              note={`Spořicí účet, 3 % ročně. Pokryje ${reserveMonths.toFixed(1).replace(".", ",")} měsíce výdajů, cíl je 6.`}
              onChange={set("reserve")}
            />
            <MoneySlider
              id="invest"
              label="Investice"
              value={shares.invest}
              amount={split.invest}
              note="Fiktivní ETF Svět 100. Někdy roste, někdy padá."
              onChange={set("invest")}
            />
          </div>
          <button
            type="button"
            className="btn mt-6 w-full bg-ink text-paper hover:bg-brand hover:text-onbrand sm:w-auto"
            onClick={props.onConfirm}
          >
            Rozdělit peníze
          </button>
        </Step>
      </div>
    </div>
  );
}

function YearEnd({ game, onNext }: { game: GameState; onNext: () => void }) {
  const closed = closeYear(game);
  const market = SCENARIOS[game.scenario][game.year];
  const before = game.history.at(-1) ?? 0;
  const worth = netWorth(closed);
  const debtGrowth = totalDebt(closed) - totalDebt(game);
  const last = closed.year === STANDARD.years;

  const rows = [
    {
      label: `ETF Svět 100 ${percent(market, true)}`,
      value: game.marketMoved ? "už započteno" : kc(closed.etf - game.etf),
      show: game.etf > 0 || game.marketMoved,
    },
    {
      label: "Úrok na spořicím účtu +3 %",
      value: kc(closed.reserve - game.reserve),
      show: game.reserve > 0,
    },
    {
      label: "Zhodnocení penzijka +3 %",
      value: kc(closed.pension - game.pension),
      show: game.pension > 0,
    },
    { label: "Úrok z dluhu", value: kc(-debtGrowth), show: debtGrowth > 0 },
  ].filter((r) => r.show);

  return (
    <Split vec={worth < before ? "draha" : game.reserve + game.etf + game.pension > 0 ? "schody" : "prazdna"}>
      <Step title={`Konec ${game.year + 1}. roku`}>
        <p className="mt-6 text-xl">Tvoje čisté jmění</p>
        <p className="huge tnum mt-2 whitespace-nowrap text-[clamp(4rem,17vw,8rem)] text-spark lg:text-[clamp(4rem,8vw,8rem)]">
          {kc(worth)}
        </p>
        <p className="mt-4 text-xl">
          {worth === before
            ? "Stejně jako loni."
            : `O ${kc(Math.abs(worth - before))} ${worth > before ? "víc" : "míň"} než ${game.year === 0 ? "na začátku" : "loni"}.`}
        </p>
        {rows.length > 0 && (
          <dl className="mt-6 divide-y divide-muted border-y border-muted">
            {rows.map((r) => (
              <div key={r.label} className="flex justify-between gap-4 py-2.5">
                <dt>{r.label}</dt>
                <dd className="tnum whitespace-nowrap font-bold">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <button type="button" className="btn btn-main mt-7 w-full sm:w-auto" onClick={onNext}>
          {last ? "Ukázat výsledek" : "Další rok"}
        </button>
      </Step>
    </Split>
  );
}
