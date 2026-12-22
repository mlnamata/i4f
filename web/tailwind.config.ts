import type { Config } from "tailwindcss";
import { theme } from "./design/tokens";

export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme,
} satisfies Config;
