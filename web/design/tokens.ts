// Design tokeny z web/03-design-brief.md. Používá web i minihra.
// Po změně barvy uprav i web/tools/contrast.py a spusť ho.
import type { Config } from "tailwindcss";

export const colors = {
  // Barvy vycházejí z českých bankovek, každá má v projektu svůj význam.
  orange: "#F79321", // dvoustovka: značka, investice
  green: "#0F7364", // stovka: rezerva, hra
  pink: "#F2A9B8", // pětistovka: zábava, školy
  ink: "#26174A", // tisícovka: text, výdaje, Summit
  paper: "#FFFFFF",
  mist: "#F1EEF6",
  muted: "#5C5270",
  border: "#CFC7DC",
  error: "#B42318",
};

export const theme = {
  extend: {
    colors,
    fontFamily: { sans: ["Archivo", "Arial", "sans-serif"] },
    maxWidth: { content: "1280px", prose: "62ch" },
    screens: { xs: "420px" },
  },
} satisfies Config["theme"];
