import type { Config } from "@react-router/dev/config";
import { PAGES } from "./app/content/pages";

export default {
  ssr: false,
  // Testy formulářů si staví vlastní verzi vedle té ostré.
  buildDirectory: process.env.I4F_BUILD || "build",
  prerender: Object.values(PAGES).map((p) => p.path),
} satisfies Config;
