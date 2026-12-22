import type { FormName } from "../../supabase/functions/_shared/schemas";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";

export async function callFunction(name: string, body: object): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify(body),
    });
    return (await res.json()) as { ok: boolean; error?: string };
  } catch {
    return { ok: false };
  }
}

/** Zkontroluje data stejným schématem jako server. Vrací chyby podle polí. */
export async function validate(form: FormName, data: object): Promise<Record<string, string>> {
  const { SCHEMAS } = await import("../../supabase/functions/_shared/schemas");
  const result = SCHEMAS[form].safeParse(data);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) errors[String(issue.path[0])] ??= issue.message;
  return errors;
}
