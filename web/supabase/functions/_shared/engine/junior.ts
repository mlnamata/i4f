// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { JUNIOR } from "./params.ts";
import { kc } from "./format.ts";
import { isSeed, rngFor, shuffle, type Rng } from "./rng.ts";
import { rating, type GameResult, type ScorePart } from "./score.ts";

export type SavingPlace = "prasatko" | "ucet";
export type Goal = "kolo" | "mobil" | "vylet";

export interface JuniorSetup {
  seed: number;
  place: SavingPlace;
  goal: Goal;
}

export interface JuniorDecision {
  /** Podíl peněz na zábavu v %, zbytek se odloží. */
  fun: number;
  /** Volba u události, null v měsíci bez události. */
  choice: string | null;
}

export interface JuniorLog extends JuniorSetup {
  mode: "junior";
  months: JuniorDecision[];
}

export interface JuniorState {
  setup: JuniorSetup;
  events: (JuniorEventId | null)[];
  month: number;
  phase: "allocate" | "event" | "summary" | "done";
  savings: number;
  /** Dluh u rodičů, bez úroku, splácí se sám z dalších peněz. */
  debt: number;
  happiness: number;
  income: number;
  payment: number;
  free: number;
  history: number[];
}

export interface JuniorOutcome {
  state: JuniorState;
  message: string;
  tone: "good" | "bad" | "neutral";
}

interface JuniorChoice {
  id: string;
  label: string;
  hint: string;
  apply: (s: JuniorState, rng: Rng) => JuniorOutcome;
}

export const JUNIOR_EVENT_IDS = ["nakup", "penezenka", "darek", "vyhra", "kamarad", "mikina"] as const;
export type JuniorEventId = (typeof JUNIOR_EVENT_IDS)[number];

const clamp = (h: number) => Math.max(0, Math.min(100, h));
const mood = (s: JuniorState, d: number) => ({ ...s, happiness: clamp(s.happiness + d) });

function pay(s: JuniorState, amount: number): JuniorState {
  const own = Math.min(s.savings, amount);
  const missing = amount - own;
  const next = { ...s, savings: s.savings - own, debt: s.debt + missing };
  return missing > 0 ? mood(next, JUNIOR.shortfallHappiness) : next;
}

const debtNote = (before: JuniorState, after: JuniorState) =>
  after.debt > before.debt ? ` ${kc(after.debt - before.debt)} ti museli půjčit rodiče.` : "";

export const JUNIOR_EVENTS: Record<
  JuniorEventId,
  { id: JuniorEventId; title: string; text: string; choices: JuniorChoice[] }
> = {
  nakup: {
    id: "nakup",
    title: "Nový skin",
    text: "Ve hře je limitovaný skin za 499 Kč. Zmizí prý za 24 hodin.",
    choices: [
      {
        id: "koupit",
        label: "Koupit",
        hint: "499 Kč, spokojenost +3",
        apply: (s) => {
          const state = mood(pay(s, 499), 3);
          return {
            state,
            message: `Skin je tvůj, za měsíc bude jiný. To „jen 24 hodin“ má jediný účel: ať nepřemýšlíš.${debtNote(s, state)}`,
            tone: "neutral",
          };
        },
      },
      {
        id: "nekoupit",
        label: "Nechat být",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Za dva dny je v obchodě další „limitovaná“ nabídka. 499 Kč zůstalo tobě.",
          tone: "good",
        }),
      },
    ],
  },
  penezenka: {
    id: "penezenka",
    title: "Ztracená peněženka",
    text: "Peněženka zůstala v autobuse. Bylo v ní 300 Kč a platební karta.",
    choices: [
      {
        id: "blokovat",
        label: "Hned zablokovat kartu",
        hint: "přijdeš o 300 Kč",
        apply: (s) => ({
          state: pay(s, 300),
          message: "Hotovost je pryč, ale na účet se nikdo nedostal. Kartu zablokuješ v aplikaci za minutu.",
          tone: "good",
        }),
      },
      {
        id: "pockat",
        label: "Počkat, třeba ji někdo vrátí",
        hint: "karta zůstává aktivní",
        apply: (s) => {
          const state = pay(s, 800);
          return {
            state,
            message: `Někdo mezitím kartou zaplatil 500 Kč bezkontaktně. Kartu blokuj hned, novou dostaneš.${debtNote(s, state)}`,
            tone: "bad",
          };
        },
      },
    ],
  },
  darek: {
    id: "darek",
    title: "Narozeniny",
    text: "Od babičky přišla obálka a v ní 2 000 Kč.",
    choices: [
      {
        id: "odlozit",
        label: "Všechno odložit",
        hint: "+2 000 Kč k úsporám",
        apply: (s) => ({
          state: { ...s, savings: s.savings + 2_000 },
          message: "Cíl je o kus blíž. Peníze, se kterými nepočítáš, se šetří nejlíp.",
          tone: "good",
        }),
      },
      {
        id: "pul",
        label: "Půl na půl",
        hint: "+1 000 Kč, spokojenost +5",
        apply: (s) => ({
          state: mood({ ...s, savings: s.savings + 1_000 }, 5),
          message: "Trochu radosti, trochu úspor. Tohle se dá dělat celý život.",
          tone: "good",
        }),
      },
      {
        id: "utratit",
        label: "Všechno utratit",
        hint: "spokojenost +10",
        apply: (s) => ({
          state: mood(s, 10),
          message: "Povedený den. Cíl je ale pořád stejně daleko jako včera.",
          tone: "neutral",
        }),
      },
    ],
  },
  vyhra: {
    id: "vyhra",
    title: "SMS o výhře",
    text: "„Gratulujeme! Vyhráváš telefon. Pro doručení zadej číslo karty a zaplať 1 Kč.“",
    choices: [
      {
        id: "zadat",
        label: "Zadat kartu",
        hint: "je to jen koruna",
        apply: (s) => {
          const state = pay(s, 1_000);
          return {
            state,
            message: `Místo koruny zmizelo 1 000 Kč a telefon nepřišel. Kdo nesoutěží, nevyhrává.${debtNote(s, state)}`,
            tone: "bad",
          };
        },
      },
      {
        id: "smazat",
        label: "Smazat",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Správně. Číslo karty nikdy nepatří do odkazu z SMS.",
          tone: "good",
        }),
      },
      {
        id: "ukazat",
        label: "Ukázat rodičům",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Je to podvod a teď to ví i doma. Zeptat se je vždycky lepší než kliknout.",
          tone: "good",
        }),
      },
    ],
  },
  kamarad: {
    id: "kamarad",
    title: "Půjčíš mi pětistovku?",
    text: "Kamarád potřebuje 500 Kč a slibuje, že je příští týden vrátí.",
    choices: [
      {
        id: "pujcit",
        label: "Půjčit 500 Kč",
        hint: "možná se vrátí, možná ne",
        apply: (s, rng) => {
          if (rng() < 0.6)
            return {
              state: mood(s, 3),
              message: "Vrátil je a kamarádství drží. Domluvte se vždycky na konkrétním dni.",
              tone: "good",
            };
          const state = pay(s, 500);
          return {
            state,
            message: `Příští týden trvá už měsíc. Půjčuj jen tolik, o kolik můžeš přijít.${debtNote(s, state)}`,
            tone: "bad",
          };
        },
      },
      {
        id: "odmitnout",
        label: "Nepůjčit",
        hint: "spokojenost −3",
        apply: (s) => ({
          state: mood(s, -3),
          message: "Říct ne je nepříjemné, ale v pořádku. Peníze zůstaly u tebe.",
          tone: "neutral",
        }),
      },
    ],
  },
  mikina: {
    id: "mikina",
    title: "Sleva „jen dnes“",
    text: "Mikina stála 1 499 Kč, teď jen 899 Kč. Odpočet na stránce ukazuje 14 minut.",
    choices: [
      {
        id: "koupit",
        label: "Koupit, než to skončí",
        hint: "899 Kč, spokojenost +5",
        apply: (s) => {
          const state = mood(pay(s, 899), 5);
          return {
            state,
            message: `Nová mikina, minus 899 Kč. Zítra odpočet začal znovu od začátku.${debtNote(s, state)}`,
            tone: "neutral",
          };
        },
      },
      {
        id: "vyspat",
        label: "Vyspat se na to",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Ráno už tě mikina tolik neláká. Odpočet na slevu je nátlak, ne pomoc.",
          tone: "good",
        }),
      },
    ],
  },
};

/** Šest událostí, každý druhý měsíc jedna. */
function drawEvents(seed: number): (JuniorEventId | null)[] {
  const ids = shuffle(JUNIOR_EVENT_IDS, rngFor(seed, "junior"));
  return Array.from({ length: JUNIOR.months }, (_, m) => (m % 2 === 1 ? ids[(m - 1) / 2] : null));
}

export function newJuniorGame(setup: JuniorSetup): JuniorState {
  return startMonth({
    setup,
    events: drawEvents(setup.seed),
    month: 0,
    phase: "allocate",
    savings: 0,
    debt: 0,
    happiness: JUNIOR.startHappiness,
    income: 0,
    payment: 0,
    free: 0,
    history: [],
  });
}

function startMonth(s: JuniorState): JuniorState {
  const summer = s.month >= JUNIOR.months - 2;
  const income = JUNIOR.allowance + (summer ? JUNIOR.summerJob : 0);
  const payment = Math.min(s.debt, income);
  return { ...s, phase: "allocate", income, payment, debt: s.debt - payment, free: income - payment };
}

export function juniorFunEffect(fun: number, income: number): number {
  const { high, low, highDelta, midDelta, lowDelta } = JUNIOR.fun;
  const ratio = fun / income;
  return ratio >= high ? highDelta : ratio >= low ? midDelta : lowDelta;
}

export function allocateMonth(s: JuniorState, fun: number): JuniorState {
  if (s.phase !== "allocate") throw new Error("Rozdělení teď není na řadě.");
  if (!Number.isInteger(fun) || fun < 0 || fun > 100) throw new Error("Neplatné rozdělení peněz.");
  const spent = Math.round((s.free * fun) / 100);
  return {
    ...mood(s, juniorFunEffect(spent, s.income)),
    savings: s.savings + s.free - spent,
    phase: s.events[s.month] ? "event" : "summary",
  };
}

export function applyJuniorEvent(s: JuniorState, choiceId: string): JuniorOutcome {
  const id = s.events[s.month];
  if (s.phase !== "event" || !id) throw new Error("Událost teď není na řadě.");
  const choice = JUNIOR_EVENTS[id].choices.find((c) => c.id === choiceId);
  if (!choice) throw new Error(`Neznámá volba: ${id}/${choiceId}`);
  const out = choice.apply(s, rngFor(s.setup.seed, `${id}:${choiceId}`));
  return { ...out, state: { ...out.state, phase: "summary" } };
}

export function endOfMonth(s: JuniorState): JuniorState {
  if (s.phase !== "summary") throw new Error("Měsíc ještě neskončil.");
  const rate = s.setup.place === "ucet" ? JUNIOR.savingsRate / 12 : 0;
  const savings = Math.round(s.savings * (1 + rate));
  const next = { ...s, savings, month: s.month + 1, history: [...s.history, savings - s.debt] };
  return next.month >= JUNIOR.months ? { ...next, phase: "done" } : startMonth(next);
}

export function scoreJunior(s: JuniorState): GameResult {
  const own = Math.max(0, s.savings - s.debt);
  const rest = Math.max(0, own - JUNIOR.goal);
  const parts: ScorePart[] = [
    { key: "cil", label: "Cíl", max: 50, points: Math.min(own / JUNIOR.goal, 1) * 50 },
    { key: "rezerva", label: "Zbylo navíc", max: 20, points: Math.min(rest / JUNIOR.extraReserve, 1) * 20 },
    {
      key: "dluhy",
      label: "Bez dluhu u rodičů",
      max: 20,
      points: (1 - Math.min(s.debt / JUNIOR.parentDebtLimit, 1)) * 20,
    },
    { key: "spokojenost", label: "Spokojenost", max: 10, points: s.happiness / 10 },
  ];
  const score = Math.round(parts.reduce((sum, p) => sum + p.points, 0));
  return {
    score,
    rating: rating(score),
    parts,
    netWorth: s.savings - s.debt,
    reserveMonths: 0,
    debt: s.debt,
    happiness: s.happiness,
  };
}

export function replayJunior(log: JuniorLog): { state: JuniorState; result: GameResult } {
  if (!isSeed(log.seed)) throw new Error("Neplatný seed.");
  if (!["prasatko", "ucet"].includes(log.place)) throw new Error("Neznámé místo pro úspory.");
  if (!["kolo", "mobil", "vylet"].includes(log.goal)) throw new Error("Neznámý cíl.");
  if (log.months.length !== JUNIOR.months) throw new Error("Hra není dohraná.");
  let s = newJuniorGame({ seed: log.seed, place: log.place, goal: log.goal });
  for (const m of log.months) {
    s = allocateMonth(s, m.fun);
    if (s.phase === "event") s = applyJuniorEvent(s, m.choice ?? "").state;
    s = endOfMonth(s);
  }
  return { state: s, result: scoreJunior(s) };
}
