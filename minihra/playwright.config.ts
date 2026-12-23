import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:4174/hrat/", locale: "cs-CZ" },
  projects: [{ name: "mobil", use: { ...devices["Pixel 7"] } }],
  webServer: {
    command: "npx vite build && npx vite preview --port 4174 --strictPort",
    url: "http://localhost:4174/hrat/",
    reuseExistingServer: !process.env.CI,
  },
});
