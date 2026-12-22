import { expect, it } from "vitest";
import { shift } from "../src/lib/shares";

it("posuvníky vždy dají dohromady 100 %", () => {
  let s = { fun: 30, reserve: 40, invest: 30 };
  const keys = ["fun", "reserve", "invest"] as const;
  for (let i = 0; i < 200; i++) {
    const value = ((i * 35) % 21) * 5;
    const key = keys[i % 3];
    s = shift(s, key, value);
    expect(s[key]).toBe(value);
    expect(s.fun + s.reserve + s.invest).toBe(100);
    expect(Math.min(...Object.values(s))).toBeGreaterThanOrEqual(0);
  }
});

it("zábava si bere nejdřív z rezervy, investice zůstávají", () => {
  expect(shift({ fun: 30, reserve: 40, invest: 30 }, "fun", 50)).toEqual({
    fun: 50,
    reserve: 20,
    invest: 30,
  });
});
