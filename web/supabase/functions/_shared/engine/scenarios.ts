// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
// Roční výnosy fiktivního ETF „Svět 100“. Fiktivní čísla inspirovaná historií.
export type ScenarioId = "A" | "B" | "C";

export const SCENARIOS: Record<ScenarioId, readonly number[]> = {
  A: [0.12, 0.18, -0.14, 0.09, 0.21, -0.06, 0.11, 0.16, -0.19, 0.24],
  B: [-0.17, 0.2, 0.08, 0.13, -0.05, 0.15, 0.06, 0.19, -0.09, 0.14],
  C: [0.07, 0.1, 0.22, -0.24, 0.26, 0.04, 0.12, -0.03, 0.09, 0.16],
};

/** Geometrický průměr, tedy skutečný roční růst za celé období. */
export function averageReturn(id: ScenarioId): number {
  const r = SCENARIOS[id];
  return r.reduce((acc, x) => acc * (1 + x), 1) ** (1 / r.length) - 1;
}
