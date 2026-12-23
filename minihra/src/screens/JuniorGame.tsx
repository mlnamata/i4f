import { useState } from "react";
import {
  allocateMonth,
  applyJuniorEvent,
  endOfMonth,
  JUNIOR,
  JUNIOR_EVENTS,
  JUNIOR_MONTHS,
  juniorFunEffect,
  kc,
  newJuniorGame,
  type JuniorDecision,
  type JuniorLog,
  type JuniorOutcome,
  type JuniorSetup,
  type JuniorState,
} from "../../engine/index.ts";
import { EventCard } from "../components/EventCard";
import { Bar } from "../components/Bar";
import { MoneySlider } from "../components/MoneySlider";
import { Page, Progress, Stats, Step } from "../components/Screen";
import { SEGMENT, Strip } from "../components/Strip";
import { GOALS } from "../lib/goals";

interface Props {
  setup: JuniorSetup;
  saved: JuniorDecision[];
  onQuit: () => void;
  onProgress: (decisions: JuniorDecision[]) => void;
  onDone: (log: JuniorLog) => void;
}

export function resumeJunior(setup: JuniorSetup, saved: JuniorDecision[]): JuniorState {
  let s = newJuniorGame(setup);
  for (const d of saved) {
    s = allocateMonth(s, d.fun);
    if (s.phase === "event") s = applyJuniorEvent(s, d.choice!).state;
    s = endOfMonth(s);
  }
  return s;
}

export function JuniorGame({ setup, saved, onQuit, onProgress, onDone }: Props) {
  const [game, setGame] = useState(() => resumeJunior(setup, saved));
  const [decisions, setDecisions] = useState(saved);
  const [fun, setFun] = useState(saved.at(-1)?.fun ?? 50);
  const [outcome, setOutcome] = useState<(JuniorOutcome & { choice: string }) | null>(null);

  const month = game.month + 1;
  const eventId = game.events[game.month];
  const event = eventId && JUNIOR_EVENTS[eventId];

  function finishMonth(s: JuniorState, choice: string | null) {
    const done = [...decisions, { fun, choice }];
    setDecisions(done);
    onProgress(done);
    if (month === JUNIOR.months) return onDone({ mode: "junior", ...setup, months: done });
    setGame(endOfMonth(s));
    setOutcome(null);
  }

  function confirm() {
    const s = allocateMonth(game, fun);
    if (s.phase === "event") setGame(s);
    else finishMonth(s, null);
  }

  function choose(id: string) {
    const out = applyJuniorEvent(game, id);
    setOutcome({ ...out, choice: id });
    setGame(out.state);
  }

  const spent = Math.round((game.free * fun) / 100);
  const mood = juniorFunEffect(spent, game.income);
  const goalLeft = Math.max(0, JUNIOR.goal - game.savings);

  return (
    <Page
      header={
        <>
          <Bar>
            <span className="flex items-center gap-5">
              <p className="tnum small">
                {JUNIOR_MONTHS[game.month]}, měsíc {month} z {JUNIOR.months}
              </p>
              <button type="button" className="link small min-h-11" onClick={onQuit}>
                Odejít
              </button>
            </span>
          </Bar>
          <div className="mt-4">
            <Progress now={month} total={JUNIOR.months} label="Průběh hry" />
          </div>
          <Stats
            items={[
              { label: "Našetřeno", value: kc(game.savings) },
              { label: `Chybí na ${GOALS[setup.goal].accusative}`, value: kc(goalLeft) },
              { label: "Dluh u rodičů", value: kc(game.debt), alert: game.debt > 0 },
              { label: "Spokojenost", value: `${game.happiness} ze 100` },
            ]}
          />
        </>
      }
    >
      {game.phase === "allocate" && (
        <Step key={month} title={`${JUNIOR_MONTHS[game.month]}: máš ${kc(game.income)}`}>
          <p className="mt-3 max-w-prose text-lg">
            {game.income > JUNIOR.allowance
              ? `Kapesné ${kc(JUNIOR.allowance)} a k tomu ${kc(JUNIOR.summerJob)} z brigády. `
              : ""}
            {game.payment > 0 ? `Rodičům vracíš ${kc(game.payment)}. ` : ""}
            Kolik utratíš a kolik odložíš?
          </p>
          <div className="mt-6">
            <Strip
              label="Peníze na měsíc"
              segments={[
                { key: "payment", label: "Rodičům", value: game.payment, className: SEGMENT.payments },
                { key: "fun", label: "Utratím", value: spent, className: SEGMENT.fun },
                { key: "save", label: "Odložím", value: game.free - spent, className: SEGMENT.reserve },
              ]}
            />
          </div>
          <div className="mt-8">
            <MoneySlider
              id="fun"
              label="Utratím"
              swatch="bg-pink"
              value={fun}
              amount={spent}
              note={
                mood > 0
                  ? `Spokojenost +${mood}`
                  : mood < 0
                    ? `Skoro nic pro radost, spokojenost −${-mood}`
                    : "Spokojenost se nemění"
              }
              onChange={setFun}
            />
          </div>
          <button type="button" className="btn btn-main mt-8 w-full sm:w-auto" onClick={confirm}>
            {event ? "Rozdělit peníze" : "Další měsíc"}
          </button>
        </Step>
      )}
      {game.phase !== "allocate" && event && (
        <EventCard
          key={`e${month}`}
          title={event.title}
          text={event.text}
          choices={event.choices.map((c) => ({ ...c, blocked: null }))}
          outcome={outcome}
          next={month === JUNIOR.months ? "Ukázat výsledek" : "Další měsíc"}
          onChoose={choose}
          onNext={() => finishMonth(game, outcome!.choice)}
        />
      )}
    </Page>
  );
}
