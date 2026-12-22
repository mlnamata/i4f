import { fail, ok, type Reply } from "../_shared/http.ts";

export interface Deps {
  /** Vrátí false, když odběratele s tímhle odkazem nemáme. */
  confirm: (token: string) => Promise<boolean>;
  unsubscribe: (token: string) => Promise<boolean>;
}

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function confirmNewsletter(body: unknown, deps: Deps): Promise<Reply> {
  const { token, action } = (body ?? {}) as Record<string, unknown>;
  if (typeof token !== "string" || !UUID.test(token)) return fail(400, "Odkaz není úplný.");
  if (action !== "potvrdit" && action !== "odhlasit") return fail(400, "Neznámá akce.");
  const found = action === "potvrdit" ? await deps.confirm(token) : await deps.unsubscribe(token);
  return found ? ok : fail(404, "Odkaz už neplatí.");
}
