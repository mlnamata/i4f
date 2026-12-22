// Styly hraní pro simulaci a testy vyváženosti.
import {
  allocateMonth,
  applyJuniorEvent,
  autoPlay,
  balancedPlayer,
  currentEvent,
  endOfMonth,
  newJuniorGame,
  reserveFirst,
  scoreJunior,
  scoreStandard,
  SENSIBLE,
  type Career,
  type Housing,
  type Player,
} from "../engine/index.ts";

const sensible: Player["choose"] = (s) => SENSIBLE[currentEvent(s).id];
const withChoice =
  (overrides: Record<string, string>): Player["choose"] =>
  (s) =>
    overrides[currentEvent(s).id] ?? SENSIBLE[currentEvent(s).id];

export const STANDARD_STYLES: Record<
  string,
  { career: Career; housing: Housing; player: Player }
> = {
  vyvazeny: { career: "prace", housing: "spolubydleni", player: balancedPlayer },
  vyvazenyVs: { career: "vs", housing: "spolubydleni", player: balancedPlayer },
  vyvazenyVsRodice: { career: "vs", housing: "rodice", player: balancedPlayer },
  jenSporeni: {
    career: "prace",
    housing: "spolubydleni",
    player: {
      allocate: () => ({ fun: 15, invest: 0 }),
      choose: withChoice({ bonus: "rezerva", penzijko: "ne" }),
    },
  },
  panikar: {
    career: "prace",
    housing: "spolubydleni",
    player: { ...balancedPlayer, choose: withChoice({ propad: "prodat" }) },
  },
  bezRezervy: {
    career: "prace",
    housing: "spolubydleni",
    player: { allocate: () => ({ fun: 15, invest: 85 }), choose: sensible },
  },
  asketa: {
    career: "prace",
    housing: "spolubydleni",
    player: { allocate: (s) => reserveFirst(s, 0), choose: withChoice({ dovolena: "nejet" }) },
  },
  naletiVsemu: {
    career: "prace",
    housing: "spolubydleni",
    player: {
      allocate: () => ({ fun: 70, invest: 0 }),
      choose: withChoice({
        mobil: "splatky",
        pujcka: "vzit",
        krypto: "vsadit-20000",
        dane: "nepodat",
        ruceni: "rucit",
        penzijko: "ne",
        sms: "kliknout",
        oprava: "dluh",
        bonus: "utratit",
      }),
    },
  },
  utraciVse: {
    career: "prace",
    housing: "najem",
    player: { allocate: () => ({ fun: 100, invest: 0 }), choose: withChoice({ bonus: "utratit" }) },
  },
};

export function playStandard(key: string, seed: number) {
  const { career, housing, player } = STANDARD_STYLES[key];
  return scoreStandard(autoPlay({ seed, career, housing }, player).state);
}

export const JUNIOR_STYLES: Record<string, { fun: number; choices: Record<string, string> }> = {
  rozumny: {
    fun: 25,
    choices: {
      nakup: "nekoupit",
      penezenka: "blokovat",
      darek: "pul",
      vyhra: "smazat",
      kamarad: "odmitnout",
      mikina: "vyspat",
    },
  },
  skrt: {
    fun: 0,
    choices: {
      nakup: "nekoupit",
      penezenka: "blokovat",
      darek: "odlozit",
      vyhra: "smazat",
      kamarad: "odmitnout",
      mikina: "vyspat",
    },
  },
  pulNaPul: {
    fun: 50,
    choices: {
      nakup: "koupit",
      penezenka: "blokovat",
      darek: "pul",
      vyhra: "smazat",
      kamarad: "pujcit",
      mikina: "koupit",
    },
  },
  utraciVse: {
    fun: 100,
    choices: {
      nakup: "koupit",
      penezenka: "pockat",
      darek: "utratit",
      vyhra: "zadat",
      kamarad: "pujcit",
      mikina: "koupit",
    },
  },
};

export function playJunior(key: string, seed: number) {
  const { fun, choices } = JUNIOR_STYLES[key];
  let s = newJuniorGame({ seed, place: "ucet", goal: "kolo" });
  while (s.phase !== "done") {
    const event = s.events[s.month];
    s = allocateMonth(s, fun);
    if (event) s = applyJuniorEvent(s, choices[event]).state;
    s = endOfMonth(s);
  }
  return scoreJunior(s);
}

/** Průměrné skóre stylu přes náhodné hry se seedy 1…n. */
export function averageScore(play: (seed: number) => { score: number }, n: number) {
  const scores = Array.from({ length: n }, (_, i) => play(i + 1).score).sort((a, b) => a - b);
  return {
    mean: scores.reduce((a, b) => a + b, 0) / n,
    p10: scores[Math.floor(n * 0.1)],
    p90: scores[Math.floor(n * 0.9)],
  };
}
