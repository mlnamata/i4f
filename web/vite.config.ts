import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { czechSpaces } from "./design/nbsp";

export default defineConfig({
  plugins: [reactRouter(), czechSpaces()],
  // Písma jako soubory: vložená do CSS by zablokovala CSP.
  build: { assetsInlineLimit: 0 },
});
