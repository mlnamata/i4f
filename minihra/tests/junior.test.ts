import { describe, expect, it } from "vitest";
import {
  allocateMonth,
  applyJuniorEvent,
  endOfMonth,
  JUNIOR_EVENTS,
  newJuniorGame,
  replay,
  type JuniorDecision,
  type JuniorEventId,
} from "../engine/index.ts";

const setup = { seed: 7, place: "ucet", goal: "kolo" } as const;

describe("junior", () => {
  it("má šest různých událostí v sudých měsících", () => {
    const { events } = newJuniorGame(setup);
    expect(new Set(events.filter(Boolean)).size).toBe(6);
    expect(events.filter((_, m) => m % 2 === 0).every((e) => e === null)).toBe(true);
  });

  it("v červenci a srpnu přidá brigádu", () => {
    let s = newJuniorGame(setup);
    const incomes = [];
    while (s.phase !== "done") {
      incomes.push(s.income);
      s = allocateMonth(s, 0);
      if (s.phase === "event")
        s = applyJuniorEvent(s, JUNIOR_EVENTS[s.events[s.month]!].choices[0].id).state;
      s = endOfMonth(s);
    }
    expect(incomes).toEqual([...Array(10).fill(1_000), 4_000, 4_000]);
  });

  it("dluh u rodičů se splatí z dalšího kapesného", () => {
    const s = { ...newJuniorGame(setup), phase: "event" as const, savings: 200 };
    s.events = s.events.map(() => "vyhra" as JuniorEventId);
    const out = applyJuniorEvent(s, "zadat").state;
    expect(out).toMatchObject({ savings: 0, debt: 800, happiness: 55 });
    expect(endOfMonth(out)).toMatchObject({ debt: 0, payment: 800, free: 200 });
  });

  it("prasátko nenese úrok, účet ano", () => {
    const after = (place: "prasatko" | "ucet") =>
      endOfMonth(allocateMonth({ ...newJuniorGame({ ...setup, place }), savings: 9_000 }, 0)).savings;
    expect(after("prasatko")).toBe(10_000);
    expect(after("ucet")).toBe(10_025);
  });

  it("server přehraje log a odmítne neúplný", () => {
    const months: JuniorDecision[] = newJuniorGame(setup).events.map((e) => ({
      fun: 25,
      choice: e ? JUNIOR_EVENTS[e].choices[1].id : null,
    }));
    const log = { mode: "junior", ...setup, months } as const;
    expect(replay(log).score).toBeGreaterThan(70);
    expect(() => replay({ ...log, months: months.slice(0, 5) })).toThrow();
    expect(() => replay({ ...log, months: months.map((m) => ({ ...m, choice: null })) })).toThrow();
  });
});
