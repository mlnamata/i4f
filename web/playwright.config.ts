import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:4173", actionTimeout: 5_000 },
  projects: [
    { name: "pocitac", testMatch: "web.spec.ts", use: { ...devices["Desktop Chrome"] } },
    { name: "mobil", testMatch: "web.spec.ts", use: { ...devices["Pixel 7"] } },
    {
      name: "formulare",
      testMatch: "formulare.spec.ts",
      use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4175" },
    },
  ],
  webServer: [
    { command: "npm run preview", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
    {
      // Web se zapnutými formuláři. Klíče jsou vymyšlené, odpovědi serveru dodávají testy.
      command: "npx react-router build && node scripts/postbuild.mjs && node scripts/serve.mjs",
      url: "http://localhost:4175",
      reuseExistingServer: !process.env.CI,
      env: {
        PORT: "4175",
        I4F_BUILD: "build-test",
        VITE_OTEVRENO: "1",
        VITE_SUPABASE_URL: "https://test.supabase.co",
        VITE_SUPABASE_ANON_KEY: "test",
        VITE_TURNSTILE_SITE_KEY: "test",
      },
    },
  ],
});
