import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { czechSpaces } from "../web/design/nbsp";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    czechSpaces(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Prvních 10 let – Invest4Future",
        short_name: "Prvních 10 let",
        description: "Rozděl výplatu, přežij deset let událostí a zjisti, kolik ti zůstane.",
        lang: "cs",
        start_url: "/",
        display: "standalone",
        background_color: "#0F7364",
        theme_color: "#0F7364",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,woff2}"] },
    }),
  ],
});
