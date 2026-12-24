const env = import.meta.env;

/** Dokud není otevřeno nebo chybí Supabase, hra funguje dál, jen se nic neukládá a skryje se kód třídy. */
export const SUPABASE_URL: string = env.VITE_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY ?? "";
export const hasBackend = Boolean(env.VITE_OTEVRENO === "1" && SUPABASE_URL && SUPABASE_ANON_KEY);
