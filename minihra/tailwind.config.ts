import type { Config } from "tailwindcss";
import { theme } from "../web/design/tokens";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "../web/design/veci.ts"],
  theme,
} satisfies Config;
