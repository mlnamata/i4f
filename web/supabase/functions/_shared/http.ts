export interface Reply {
  status: number;
  body: { ok: boolean; error?: string };
}

export const ok: Reply = { status: 200, body: { ok: true } };
export const fail = (status: number, error: string): Reply => ({ status, body: { ok: false, error } });

export interface Caller {
  /** Otisk IP adresy, samotnou adresu nikam neukládáme. */
  ipHash: string;
}

/** Společný obal funkcí: CORS, velikost těla, JSON a neočekávané chyby. */
export function serve(
  origins: string[],
  salt: string,
  handler: (body: unknown, caller: Caller) => Promise<Reply>,
) {
  return async (req: Request): Promise<Response> => {
    const origin = req.headers.get("origin") ?? "";
    const headers: Record<string, string> = {
      "Content-Type": "application/json; charset=utf-8",
      Vary: "Origin",
      ...(origins.includes(origin) && {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Headers": "authorization, apikey, content-type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      }),
    };
    const send = ({ status, body }: Reply) => new Response(JSON.stringify(body), { status, headers });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (req.method !== "POST") return send(fail(405, "Tahle adresa přijímá jen odeslané formuláře."));

    try {
      const text = await req.text();
      if (text.length > 20_000) return send(fail(413, "Zpráva je moc dlouhá."));
      let body: unknown;
      try {
        body = JSON.parse(text);
      } catch {
        return send(fail(400, "Data nedorazila celá, je potřeba odeslat je znovu."));
      }
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
      return send(await handler(body, { ipHash: await hash(ip, salt) }));
    } catch (e) {
      console.error(e);
      return send(fail(500, "Něco se u nás pokazilo. Za chvíli to půjde zkusit znovu."));
    }
  };
}

export async function hash(value: string, salt: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${value}`));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}
