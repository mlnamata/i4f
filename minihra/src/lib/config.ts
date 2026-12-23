const env = import.meta.env;

/** Bez nastaveného Supabase hra funguje dál, jen se nic neukládá a skryje se kód třídy. */
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY ?? "";
export const hasBackend = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
