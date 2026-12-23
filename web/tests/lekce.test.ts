import { describe, expect, it } from "vitest";
import { drop, REST, settle } from "../app/lib/coins";
import { agreementPay, employerCost, netPay } from "../app/lib/mzda";
import { eaten, invest, realValue } from "../app/lib/rust";
import { payment, rpsn } from "../app/lib/uver";

describe("čistá mzda 2027", () => {
  it("32 000 Kč hrubého dá 26 058 Kč", () => {
    expect(netPay(32_000, { signed: true })).toMatchObject({
      social: 2_272,
      health: 1_440,
      taxBase: 4_800,
      tax: 2_230,
      net: 26_058,
    });
  });
  it("40 000 Kč hrubého dá 31 930 Kč (stejně jako veřejné kalkulačky)", () => {
    expect(netPay(40_000, { signed: true }).net).toBe(31_930);
    expect(employerCost(40_000)).toBe(53_520);
  });
  it("bez prohlášení se sleva neodečte", () => {
    expect(netPay(32_000, { signed: false }).net).toBe(26_058 - 2_570);
  });
});

describe("dohody", () => {
  it("koruna přes limit DPP stojí 1 451 Kč na pojistném", () => {
    expect(agreementPay("dpp", 12_499, true).net).toBe(12_499);
    const over = agreementPay("dpp", 12_500, true);
    expect(over.social + over.health).toBe(1_451);
    expect(over.net).toBe(11_049);
  });
  it("bez prohlášení se strhne záloha 15 %", () => {
    expect(agreementPay("dpp", 10_000, false).tax).toBe(1_500);
  });
  it("DPČ má limit 5 000 Kč", () => {
    expect(agreementPay("dpc", 4_999, true).social).toBe(0);
    expect(agreementPay("dpc", 5_000, true).social).toBe(355);
  });
});

describe("půjčky a růst", () => {
  it("poplatek 1 250 Kč za 5 000 Kč na měsíc je RPSN přes 1 400 %", () => {
    expect(rpsn(5_000, 1_250, 30)).toBeCloseTo(14.1, 0);
  });
  it("splátky dají půjčenou částku i s úrokem", () => {
    expect(payment(12_000, 0, 12)).toBe(1_000);
    expect(payment(10_000, 0.2, 12) * 12).toBeGreaterThan(10_900);
  });
  it("inflace 2021 až 2025 snědla z tisícovky 280 Kč", () => {
    expect(Math.round(eaten(1_000))).toBe(720);
  });
  it("úrok stejný jako inflace kvůli dani nestačí", () => {
    expect(realValue(10_000, 10, 0.03, 0.03)).toBeLessThan(10_000);
  });
  it("investice bez výnosu je součet vkladů", () => {
    expect(invest(500, 2, 0).at(-1)).toBeCloseTo(12_000);
  });
});

it("uložená hromádka mincí odpovídá fyzice", () => {
  expect(settle(drop(26)).map((c) => [c.x, c.y, c.turn])).toEqual(REST);
});
