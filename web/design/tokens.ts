// Design tokeny z web/03-design-brief.md. Používá web i minihra.
// Po změně barvy uprav i web/tools/contrast.py a spusť ho.
import type { Config } from "tailwindcss";

export const colors = {
  green: "#0B4F3C", // tlačítka, hlavní plocha, rezerva
  yellow: "#FFD84D", // tlačítko na zelené, výsledná částka
  orange: "#EE8A3C", // investice, jen v grafech
  pink: "#EFB4C6", // zábava, jen v grafech
  ink: "#14221C", // text, povinné výdaje
  paper: "#FFFFFF",
  mist: "#F2F5F1", // klidná plocha pod sekcí
  muted: "#55645C",
  border: "#CBD5CD",
  error: "#B3261E", // dluhy a chyby
};

export const theme = {
  extend: {
    colors,
    fontFamily: { sans: ["Archivo", "Arial", "sans-serif"] },
    maxWidth: { content: "1320px", prose: "62ch" },
    screens: { xs: "420px" },
  },
} satisfies Config["theme"];
