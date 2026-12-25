// Design tokeny. Barvy jsou v barvy.json, význam rolí popisuje web/03-design-brief.md.
// Jinou variantu zapne `npm run barvy -- <název>`, jen na zkoušku proměnná I4F_BARVY.
import type { Config } from "tailwindcss";
import palettes from "./barvy.json" with { type: "json" };

type Variant = keyof typeof palettes.varianty;
const asked = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env
  .I4F_BARVY;
export const variant = (asked && asked in palettes.varianty ? asked : palettes.aktivni) as Variant;

const { nazev, popis, ...values } = palettes.varianty[variant];
export const about = { nazev, popis };
export const colors = values;

export const theme = {
  extend: {
    colors,
    fontFamily: { sans: ["Archivo", "Arial", "sans-serif"] },
    maxWidth: { content: "1320px", prose: "62ch" },
    screens: { xs: "420px" },
  },
} satisfies Config["theme"];
