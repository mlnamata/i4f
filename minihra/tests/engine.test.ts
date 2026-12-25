import { describe, expect, it } from "vitest";
import {
  applyAllocation,
  applyEvent,
  autoPlay,
  averageReturn,
  balancedPlayer,
  biggestDecisions,
  currentEvent,
  drawGame,
  endOfYear,
  EVENTS,
  kc,
  netWorth,
  newGame,
  projection,
  replay,
  replayStandard,
  SCENARIOS,
  type EventId,
  type GameState,
} from "../engine/index.ts";

const SEEDS = Array.from({ length: 500 }, (_, i) => i * 7919);
const setup = { seed: 42, career: "prace", housing: "spolubydleni" } as const;

/** Stav těsně před událostí s danou rezervou. */
function atEvent(id: EventId, patch: Partial<GameState> = {}): GameState {
  const s = newGame(setup);
  return { ...s, phase: "event", events: s.events.map(() => id), reserve: 100_000, ...patch };
}

describe("losování", () => {
  it("vybere 10 různých událostí", () => {
    for (const seed of SEEDS) expect(new Set(drawGame(seed).events).size).toBe(10);
  });

  it("propad trhu je jen v roce se záporným výnosem", () => {
    for (const seed of SEEDS) {
      const { scenario, events } = drawGame(seed);
      const year = events.indexOf("propad");
      if (year >= 0) {
        expect(SCENARIOS[scenario][year]).toBeLessThan(0);
        expect(year).toBeGreaterThan(0);
      }
    }
  });

  it("nová práce a penzijko nejsou v posledním roce", () => {
    for (const seed of SEEDS) expect(["prace", "penzijko"]).not.toContain(drawGame(seed).events[9]);
  });

  it("průměrné výnosy odpovídají dokumentu, skutečný růst je o něco nižší", () => {
    const mean = { A: 0.072, B: 0.064, C: 0.079 };
    for (const id of ["A", "B", "C"] as const) {
      const avg = SCENARIOS[id].reduce((a, b) => a + b, 0) / 10;
      expect(avg).toBeCloseTo(mean[id], 3);
      expect(averageReturn(id)).toBeLessThan(avg);
    }
  });
});

describe("rok hry", () => {
  it("spočítá výplatu a volné peníze", () => {
    expect(newGame(setup).budget).toMatchObject({
      income: 312_000,
      housing: 108_000,
      living: 96_000,
      free: 108_000,
    });
  });

  it("rozdělí volné peníze beze zbytku", () => {
    const s = applyAllocation(newGame(setup), { fun: 33, invest: 33 });
    const spent = Math.round(108_000 * 0.33);
    expect(s.reserve + s.etf + spent).toBe(108_000);
  });

  it("odmítne neplatné rozdělení", () => {
    const s = newGame(setup);
    for (const a of [
      { fun: 60, invest: 60 },
      { fun: -5, invest: 0 },
      { fun: 1.5, invest: 0 },
      { fun: NaN, invest: 0 },
    ])
      expect(() => applyAllocation(s, a)).toThrow();
  });

  it("student VŠ ve spolubydlení si na výdaje musí půjčit", () => {
    const s = newGame({ ...setup, career: "vs" });
    expect(s.budget.shortfall).toBe(60_000);
    expect(s.debt).toBe(60_000);
    expect(s.budget.free).toBe(0);
  });

  it("dluh se splácí přednostně, nejdřív ten nejdražší", () => {
    let s = applyEvent(atEvent("pujcka", { debt: 10_000 }), "vzit").state;
    s = endOfYear(s);
    expect(s.budget.payments).toBe(32_000 + 12_500);
    expect(s.loan + s.debt).toBe(0);
  });

  it("v roce s propadem se trh pohne jen jednou", () => {
    const s = { ...newGame(setup), scenario: "A" as const, year: 2, etf: 100_000 };
    s.events = s.events.map(() => "propad");
    const dropped = applyAllocation(s, { fun: 100, invest: 0 });
    expect(dropped.etf).toBe(86_000);
    expect(endOfYear(applyEvent(dropped, "drzet").state).etf).toBe(86_000);
  });
});

describe("události", () => {
  it("výdaj nad rezervu jde do dluhu a kazí náladu", () => {
    const { state } = applyEvent(atEvent("oprava", { reserve: 5_000 }), "rezerva");
    expect(state).toMatchObject({ reserve: 0, debt: 10_000, happiness: 55 });
  });

  it("splátky mobilu stojí 10 800 Kč a strhnou se další rok", () => {
    const s = applyEvent(atEvent("mobil"), "splatky").state;
    expect(s.installments).toBe(10_800);
    expect(endOfYear(s).budget.payments).toBe(10_800);
  });

  it("bez rezervy nejde vsadit na kryptoměnu", () => {
    expect(() => applyEvent(atEvent("krypto", { reserve: 100 }), "vsadit-20000")).toThrow();
  });

  it("rozložení výsledků kryptoměny a ručení odpovídá pravidlům", () => {
    let crypto = 0;
    let paid = 0;
    const n = 4000;
    for (let seed = 0; seed < n; seed++) {
      const at = (id: EventId) => {
        const s = atEvent(id);
        return { ...s, setup: { ...s.setup, seed } };
      };
      crypto += applyEvent(at("krypto"), "vsadit-20000").state.reserve - 100_000;
      if (applyEvent(at("ruceni"), "rucit").state.reserve < 100_000) paid++;
    }
    expect(crypto / n / 20_000).toBeCloseTo(-0.47, 1);
    expect(paid / n).toBeCloseTo(0.3, 1);
  });

  it("penzijko dostane příspěvek i v dalších letech", () => {
    const s = endOfYear(applyEvent(atEvent("penzijko"), "ano").state);
    expect(s.pension).toBe(24_000 * 1.03 + 24_000);
    expect(s.budget.pension).toBe(12_000);
  });

  it("každá volba má vysvětlení do dvou vět", () => {
    for (const event of Object.values(EVENTS)) {
      expect(event.choices.length).toBeGreaterThanOrEqual(2);
      for (const c of event.choices) {
        const { message } = applyEvent(atEvent(event.id, { etf: 50_000 }), c.id);
        const sentences = message.match(/[.!?]“?(?=\s|$)/g) ?? [];
        expect(sentences.length, message).toBeLessThanOrEqual(2);
      }
    }
  });
});

describe("celá hra", () => {
  it("replay dá stejný výsledek jako hra", () => {
    for (const seed of SEEDS.slice(0, 50)) {
      const { state, log } = autoPlay({ ...setup, seed }, balancedPlayer);
      const again = replayStandard(JSON.parse(JSON.stringify(log)));
      expect(again.state).toEqual(state);
      expect(again.result.score).toBeGreaterThanOrEqual(0);
      expect(again.result.score).toBeLessThanOrEqual(100);
    }
  });

  it("server odmítne podvržený log", () => {
    const { log } = autoPlay(setup, balancedPlayer);
    const bad = [
      { ...log, years: log.years.slice(1) },
      { ...log, career: "toString" },
      { ...log, seed: 1.5 },
      { ...log, years: log.years.map((y) => ({ ...y, choice: "vyhrat" })) },
      { ...log, mode: "cheat" },
    ];
    for (const b of bad) expect(() => replay(b as never)).toThrow();
  });

  it("rozbor najde tři největší rozhodnutí seřazená podle dopadu", () => {
    const { log } = autoPlay(setup, balancedPlayer);
    const top = biggestDecisions(log);
    expect(top).toHaveLength(3);
    const sizes = top.map((t) => Math.abs(t.impact));
    expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
  });

  it("rozbor neukáže stejné rozhodnutí dvakrát", () => {
    for (const seed of SEEDS.slice(0, 20)) {
      // Poslední volba v pořadí, u ní se dřív rozbor zapsal víckrát.
      const { log } = autoPlay(
        { ...setup, seed },
        {
          allocate: () => ({ fun: 30, invest: 30 }),
          choose: (s) => currentEvent(s).choices.at(-1)!.id,
        },
      );
      const years = biggestDecisions(log, 20).map((t) => t.year);
      expect(new Set(years).size).toBe(years.length);
    }
  });

  it("po 30 letech VŠ cesta dožene práci", () => {
    const run = (career: "prace" | "vs") => {
      const { state, log } = autoPlay({ ...setup, career }, balancedPlayer);
      return { now: netWorth(state), later: projection(state, log) };
    };
    const work = run("prace");
    const uni = run("vs");
    expect(uni.now).toBeLessThan(work.now);
    expect(uni.later).toBeGreaterThan(work.later);
  });

  it("formátuje koruny česky", () => {
    expect(kc(-1234567)).toBe("−1\u00a0234\u00a0567\u00a0Kč");
  });
});
