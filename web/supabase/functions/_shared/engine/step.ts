// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { STANDARD } from "./params.ts";
import { drawGame } from "./draw.ts";
import { rngFor } from "./rng.ts";
import { SCENARIOS } from "./scenarios.ts";
import { EVENTS, type GameEvent, type Outcome } from "./events.ts";
import {
  clampHappiness,
  monthlyCosts,
  monthlyIncome,
  netWorth,
  type Allocation,
  type GameState,
  type StandardSetup,
} from "./state.ts";

const EMPTY_BUDGET = { income: 0, housing: 0, living: 0, payments: 0, pension: 0, shortfall: 0, free: 0 };

export function newGame(setup: StandardSetup): GameState {
  const { scenario, events } = drawGame(setup.seed);
  return startYear({
    setup,
    scenario,
    events,
    year: 0,
    phase: "allocate",
    incomeFactor: 1,
    extraHousing: 0,
    reserve: 0,
    etf: 0,
    pension: 0,
    hasPension: false,
    debt: 0,
    loan: 0,
    installments: 0,
    happiness: STANDARD.startHappiness,
    marketMoved: false,
    budget: EMPTY_BUDGET,
    history: [],
  });
}

/** 1. Výplata: povinné výdaje, splátky dluhů a penzijko se strhnou samy. */
function startYear(prev: GameState): GameState {
  const s = { ...prev, phase: "allocate" as const, marketMoved: false };
  const income = Math.round(monthlyIncome(s.setup.career, s.year) * s.incomeFactor * 12);
  const costs = monthlyCosts(s);
  const housing = Math.round(costs.housing * 12);
  const living = Math.round(costs.living * 12);
  let free = income - housing - living;

  let shortfall = 0;
  if (free < 0) {
    shortfall = -free;
    const fromReserve = Math.min(s.reserve, shortfall);
    s.reserve -= fromReserve;
    s.debt += shortfall - fromReserve;
    free = 0;
  }

  let payments = 0;
  for (const key of ["installments", "loan", "debt"] as const) {
    const part = Math.min(s[key], free);
    s[key] -= part;
    free -= part;
    payments += part;
  }

  let pension = 0;
  if (s.hasPension && free >= STANDARD.pensionYearly) {
    pension = STANDARD.pensionYearly;
    free -= pension;
    s.pension += pension * 2;
  }

  s.budget = { income, housing, living, payments, pension, shortfall, free };
  return s;
}

export function splitFree(free: number, a: Allocation) {
  const fun = Math.round((free * a.fun) / 100);
  const invest = Math.round((free * a.invest) / 100);
  return { fun, invest, reserve: free - fun - invest };
}

/** Jak zábava změní spokojenost podle podílu na ročním příjmu. */
export function funEffect(fun: number, income: number): number {
  const { high, low, highDelta, midDelta, lowDelta } = STANDARD.fun;
  const ratio = income > 0 ? fun / income : 0;
  return ratio >= high ? highDelta : ratio >= low ? midDelta : lowDelta;
}

/** 2. Rozdělení volných peněz. */
export function applyAllocation(s: GameState, a: Allocation): GameState {
  if (s.phase !== "allocate") throw new Error("Rozdělení teď není na řadě.");
  const valid = (x: number) => Number.isInteger(x) && x >= 0 && x <= 100;
  if (!valid(a.fun) || !valid(a.invest) || a.fun + a.invest > 100)
    throw new Error("Neplatné rozdělení peněz.");
  const { fun, invest, reserve } = splitFree(s.budget.free, a);
  const next: GameState = {
    ...s,
    phase: "event",
    reserve: s.reserve + reserve,
    etf: s.etf + invest,
    happiness: clampHappiness(s.happiness + funEffect(fun, s.budget.income)),
  };
  // Propad trhu: hráč se rozhoduje až ve chvíli, kdy trh spadl.
  return s.events[s.year] === "propad" ? moveMarket(next) : next;
}

function moveMarket(s: GameState): GameState {
  return {
    ...s,
    etf: Math.round(s.etf * (1 + SCENARIOS[s.scenario][s.year])),
    marketMoved: true,
  };
}

export const currentEvent = (s: GameState): GameEvent => EVENTS[s.events[s.year]];

/** 3. Událost roku. */
export function applyEvent(s: GameState, choiceId: string): Outcome {
  if (s.phase !== "event") throw new Error("Událost teď není na řadě.");
  const event = currentEvent(s);
  const choice = event.choices.find((c) => c.id === choiceId);
  if (!choice) throw new Error(`Neznámá volba: ${event.id}/${choiceId}`);
  if (choice.blocked?.(s)) throw new Error(`Volba není k dispozici: ${event.id}/${choiceId}`);
  const out = choice.apply(s, rngFor(s.setup.seed, `${event.id}:${choiceId}`));
  return { ...out, state: { ...out.state, phase: "summary" } };
}

/** 4. Konec roku: trh se pohne a připíšou se úroky. */
export function closeYear(s: GameState): GameState {
  if (s.phase !== "summary") throw new Error("Rok ještě neskončil.");
  const moved = s.marketMoved ? s : moveMarket(s);
  const closed: GameState = {
    ...moved,
    reserve: Math.round(moved.reserve * (1 + STANDARD.savingsRate)),
    pension: Math.round(moved.pension * (1 + STANDARD.pensionRate)),
    debt: Math.round(moved.debt * (1 + STANDARD.debtRate)),
    loan: Math.round(moved.loan * (1 + STANDARD.loanRate)),
    year: moved.year + 1,
  };
  return { ...closed, history: [...s.history, netWorth(closed)] };
}

/** Uzavře rok a rovnou připraví další výplatu. */
export function endOfYear(s: GameState): GameState {
  const closed = closeYear(s);
  return closed.year >= STANDARD.years ? { ...closed, phase: "done" } : startYear(closed);
}
