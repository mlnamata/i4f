// Design tokeny z web/03-design-brief.md. Používá web i minihra.
// Po změně barvy spusť `python3 web/tools/contrast.py`.
import type { Config } from "tailwindcss";

export const colors = {
  ink: "#0B1F1A",
  primary: { DEFAULT: "#127A5A", hover: "#0E6249" },
  lime: "#C6F432",
  bg: "#F6F8F5",
  surface: "#FFFFFF",
  muted: "#4A5A55",
  border: "#D9E0DC",
  error: "#B42318",
  warning: "#B54708",
};

export const theme = {
  extend: {
    colors,
    fontFamily: {
      display: ['"Manrope Variable"', "system-ui", "sans-serif"],
      sans: ['"Inter Variable"', "system-ui", "sans-serif"],
    },
    borderRadius: { card: "16px", field: "8px" },
    maxWidth: { content: "1200px", prose: "68ch" },
    boxShadow: { card: "0 1px 2px rgb(11 31 26 / 0.06)" },
  },
} satisfies Config["theme"];
