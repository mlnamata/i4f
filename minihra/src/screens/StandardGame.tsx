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
import { Page, Progress, Stats, Step } from "../components/Screen";
import { SEGMENT, Strip } from "../components/Strip";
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
    <Page
      tone={game.phase !== "allocate" && !closing ? "event" : "plain"}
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
          <div className="mt-4">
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
    </Page>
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

  return (
    <Step title={`Za rok vyděláš ${kc(b.income)}`}>
      <p className="mt-3 max-w-prose text-lg">
        {b.shortfall > 0
          ? `Na bydlení a běžný život to nestačí, chybí ${kc(b.shortfall)}. Co nepokryje rezerva, jde do dluhu s úrokem ${percent(STANDARD.debtRate)}.`
          : `Bydlení a běžný život spolknou ${kc(b.housing + b.living)}.${b.payments > 0 ? ` Dalších ${kc(b.payments)} šlo na splátky.` : ""}${b.pension > 0 ? ` Na penzijko odešlo ${kc(b.pension)}.` : ""} ${b.free > 0 ? `Rozděl zbylých ${kc(b.free)}.` : "Letos nezbylo nic."}`}
      </p>
      <div className="mt-6">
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
      </div>
      {b.free > 0 && (
        <div className="mt-8 space-y-6">
          <MoneySlider
            id="fun"
            label="Zábava"
            swatch="bg-fun"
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
            swatch="bg-reserve"
            value={shares.reserve}
            amount={split.reserve}
            note={`Spořicí účet, 3 % ročně. Pokryje ${reserveMonths.toFixed(1).replace(".", ",")} měsíce výdajů, cíl je 6.`}
            onChange={set("reserve")}
          />
          <MoneySlider
            id="invest"
            label="Investice"
            swatch="bg-invest"
            value={shares.invest}
            amount={split.invest}
            note="Fiktivní ETF Svět 100. Někdy roste, někdy padá."
            onChange={set("invest")}
          />
        </div>
      )}
      <button type="button" className="btn btn-main mt-8 w-full sm:w-auto" onClick={props.onConfirm}>
        {b.free > 0 ? "Rozdělit peníze" : "Pokračovat"}
      </button>
    </Step>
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
    <Step title={`Konec ${game.year + 1}. roku`}>
      <p className="mt-6 text-lg">Tvoje čisté jmění</p>
      <p className="tnum mt-4 text-7xl font-black leading-none [font-stretch:66%] sm:text-9xl">
        <mark>{kc(worth)}</mark>
      </p>
      <p className="mt-3 text-lg">
        {worth === before
          ? "Stejně jako loni."
          : `O ${kc(Math.abs(worth - before))} ${worth > before ? "víc" : "míň"} než ${game.year === 0 ? "na začátku" : "loni"}.`}
      </p>
      {rows.length > 0 && (
        <dl className="bars mt-8 border border-border">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-4 px-4 py-3">
              <dt>{r.label}</dt>
              <dd className="tnum font-bold">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <button type="button" className="btn btn-main mt-8 w-full sm:w-auto" onClick={onNext}>
        {last ? "Ukázat výsledek" : "Další rok"}
      </button>
    </Step>
  );
}
