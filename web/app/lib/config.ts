const env = import.meta.env;

/** Produkční adresa bez lomítka na konci. Dokud chybí, web se nenechá indexovat. */
export const SITE_URL: string = env.VITE_SITE_URL ?? "";
/** Hra se sestavuje spolu s webem, viz scripts/postbuild.mjs. */
export const GAME_PATH = "/hrat/";
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY ?? "";
export const TURNSTILE_SITE_KEY: string = env.VITE_TURNSTILE_SITE_KEY ?? "";
export const hasForms = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && TURNSTILE_SITE_KEY);
