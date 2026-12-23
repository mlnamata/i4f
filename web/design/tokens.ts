// Design tokeny z web/03-design-brief.md. Používá web i minihra.
// Po změně barvy uprav i web/tools/contrast.py a spusť ho.
import type { Config } from "tailwindcss";

export const colors = {
  green: "#00694C", // hlavní plocha webu, rezerva
  yellow: "#FFE033", // zvýrazňovač, mince, hlavní tlačítko
  orange: "#FF7A1A", // investice, Summit
  pink: "#F9A8C6", // zábava, události
  ink: "#10231C", // text, povinné výdaje
  paper: "#FFFFFF",
  mist: "#EAF3E4", // proužky na papíře do tiskárny výplatních pásek
  muted: "#465A4F",
  border: "#B7CBBB",
  error: "#BF2418", // dluhy a chyby
};

export const theme = {
  extend: {
    colors,
    fontFamily: { sans: ["Archivo", "Arial", "sans-serif"] },
    maxWidth: { content: "1320px", prose: "62ch" },
    screens: { xs: "420px" },
  },
} satisfies Config["theme"];
