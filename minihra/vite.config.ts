import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Prvních 10 let – Invest4Future",
        short_name: "Prvních 10 let",
        description: "Hra o penězích, ve které můžeš chybovat.",
        lang: "cs",
        start_url: "/",
        display: "standalone",
        background_color: "#F6F8F5",
        theme_color: "#0B1F1A",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,woff2}"], globIgnores: ["**/*cyrillic*", "**/*greek*", "**/*vietnamese*"] },
    }),
  ],
});
