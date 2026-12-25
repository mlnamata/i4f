import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { czechSpaces } from "../web/design/nbsp";
import { colors } from "../web/design/tokens";
import { VitePWA } from "vite-plugin-pwa";

/** Hra běží na stejné doméně jako web, viz web/scripts/postbuild.mjs. */
const BASE = "/hrat/";

export default defineConfig({
  base: BASE,
  // Klíče k Supabase jsou stejné jako u webu, proto se čtou z jednoho souboru.
  envDir: "../web",
  plugins: [
    react(),
    czechSpaces(),
    { name: "barva-listy", transformIndexHtml: (html) => html.replace("__THEME__", colors.brand) },
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Prvních 10 let – Invest4Future",
        short_name: "Prvních 10 let",
        description: "Rozděl výplatu, přežij deset let událostí a zjisti, kolik ti zůstane.",
        lang: "cs",
        start_url: BASE,
        scope: BASE,
        display: "standalone",
        background_color: colors.brand,
        theme_color: colors.brand,
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2,webp}"],
        // Obrázky, které používá jen web
        globIgnores: ["**/{lavice,lupa,nuzky,ponozka,schranka,stul,tac,telefon,tiskarna,uctenka}-*.webp"],
      },
    }),
  ],
});
