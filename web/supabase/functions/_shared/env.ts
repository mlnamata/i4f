import { createClient } from "@supabase/supabase-js";

declare const Deno: { env: { get(name: string): string | undefined } };

export function required(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Chybí proměnná ${name}.`);
  return value;
}

/** Adresa, na které web běží, dokud nemá vlastní doménu. */
const DEFAULT_ORIGIN = "https://web-jrwc.vercel.app";

/** Adresy, ze kterých smí funkce volat prohlížeč, oddělené čárkou. První je hlavní web. */
export const origins = () =>
  (Deno.env.get("ALLOWED_ORIGINS") || DEFAULT_ORIGIN).split(",").map((o) => o.trim());

/** Sůl pro otisky IP adres a zařízení. Když není nastavená vlastní, poslouží tajný klíč, který zná jen server. */
export const salt = () => Deno.env.get("HASH_SALT") || required("SUPABASE_SERVICE_ROLE_KEY");

/** Klient s plným přístupem. Klíč zná jen server. */
export const admin = () =>
  createClient(required("SUPABASE_URL"), required("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false },
  });

export async function allowRequest(key: string, max: number, minutes: number): Promise<boolean> {
  const { data, error } = await admin().rpc("allow_request", { p_key: key, p_max: max, p_minutes: minutes });
  if (error) throw error;
  return data as boolean;
}
