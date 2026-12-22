import { describe, expect, it } from "vitest";
import { averageScore, playJunior, playStandard } from "../tools/strategie.ts";

const N = 200;
const standard = (key: string) => averageScore((seed) => playStandard(key, seed), N).mean;
const junior = (key: string) => averageScore((seed) => playJunior(key, seed), N).mean;

describe("vyváženost: skóre odměňuje to, co má hra učit", () => {
  it("vyvážená strategie poráží všechny ostatní styly", () => {
    const best = standard("vyvazeny");
    expect(best).toBeGreaterThanOrEqual(85);
    for (const key of ["jenSporeni", "panikar", "bezRezervy", "asketa", "naletiVsemu", "utraciVse"])
      expect(standard(key), key).toBeLessThan(best - 5);
  });

  it("kdo utratí všechno, skončí pod 50 body", () => {
    expect(standard("utraciVse")).toBeLessThan(50);
    expect(junior("utraciVse")).toBeLessThan(50);
  });

  it("i cesta přes VŠ může skončit dobře", () => {
    expect(standard("vyvazenyVsRodice")).toBeGreaterThanOrEqual(85);
  });

  it("v Junioru je nejlepší šetřit a zároveň žít", () => {
    expect(junior("rozumny")).toBeGreaterThan(junior("skrt"));
    expect(junior("skrt")).toBeGreaterThan(junior("pulNaPul"));
  });
});
