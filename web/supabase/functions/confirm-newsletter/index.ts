import { admin, origins, required } from "../_shared/env.ts";
import { serve } from "../_shared/http.ts";
import { confirmNewsletter } from "./handler.ts";

declare const Deno: { serve(handler: (req: Request) => Promise<Response>): void };

async function update(token: string, change: Record<string, string | null>): Promise<boolean> {
  const { data, error } = await admin()
    .from("newsletter_subscribers")
    .update(change)
    .eq("confirm_token", token)
    .select("id");
  if (error) throw error;
  return data.length > 0;
}

Deno.serve(
  serve(origins(), required("HASH_SALT"), (body) =>
    confirmNewsletter(body, {
      confirm: (token) => update(token, { confirmed_at: new Date().toISOString(), unsubscribed_at: null }),
      unsubscribe: (token) => update(token, { unsubscribed_at: new Date().toISOString() }),
    }),
  ),
);
