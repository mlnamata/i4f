import { brevo } from "../_shared/email.ts";
import { admin, allowRequest, origins, required } from "../_shared/env.ts";
import { serve } from "../_shared/http.ts";
import { submitForm } from "./handler.ts";

declare const Deno: { serve(handler: (req: Request) => Promise<Response>): void };

Deno.serve(
  serve(origins(), required("HASH_SALT"), (body, caller) =>
    submitForm(body, caller, {
      siteUrl: origins()[0],
      teamEmail: required("TEAM_NOTIFY_EMAIL"),
      allow: allowRequest,
      mail: brevo(required("EMAIL_API_KEY"), required("EMAIL_FROM")),
      async verifyHuman(token) {
        const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ secret: required("TURNSTILE_SECRET_KEY"), response: token }),
        });
        return ((await res.json()) as { success: boolean }).success;
      },
      async insert(table, row) {
        const { error } = await admin().from(table).insert(row);
        if (error) throw error;
      },
      async subscribe(row) {
        const table = admin().from("newsletter_subscribers");
        const { data: existing, error } = await table
          .select("confirmed_at, unsubscribed_at")
          .eq("email", row.email)
          .maybeSingle();
        if (error) throw error;
        if (existing?.confirmed_at && !existing.unsubscribed_at) return null;
        const token = crypto.randomUUID();
        const { error: failed } = await table.upsert(
          {
            ...row,
            confirm_token: token,
            confirmed_at: null,
            unsubscribed_at: null,
            created_at: new Date().toISOString(),
          },
          { onConflict: "email" },
        );
        if (failed) throw failed;
        return token;
      },
    }),
  ),
);
