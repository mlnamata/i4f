import type { Config } from "@react-router/dev/config";
import { PAGES } from "./app/content/pages";

export default {
  ssr: false,
  prerender: Object.values(PAGES).map((p) => p.path),
} satisfies Config;
