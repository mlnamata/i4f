import type { Goal } from "../../engine/index.ts";

export const GOALS: Record<Goal, { label: string; accusative: string }> = {
  kolo: { label: "Kolo", accusative: "kolo" },
  mobil: { label: "Mobil", accusative: "mobil" },
  vylet: { label: "Výlet s kamarády", accusative: "výlet" },
};
