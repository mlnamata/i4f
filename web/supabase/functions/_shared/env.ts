import { createClient } from "@supabase/supabase-js";

declare const Deno: { env: { get(name: string): string | undefined } };

export function required(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Chybí proměnná ${name}.`);
  return value;
}

/** Adresy, ze kterých smí funkce volat prohlížeč, oddělené čárkou. První je hlavní web. */
export const origins = () =>
  required("ALLOWED_ORIGINS")
    .split(",")
    .map((o) => o.trim());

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
