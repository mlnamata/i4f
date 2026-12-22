const env = import.meta.env;

/** Produkční adresa bez lomítka na konci. Dokud chybí, web se nenechá indexovat. */
export const SITE_URL: string = env.VITE_SITE_URL ?? "";
/** Adresa hry, např. https://hra.invest4future.cz */
export const GAME_URL: string = env.VITE_GAME_URL ?? "";
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY ?? "";
export const TURNSTILE_SITE_KEY: string = env.VITE_TURNSTILE_SITE_KEY ?? "";
export const hasForms = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && TURNSTILE_SITE_KEY);
