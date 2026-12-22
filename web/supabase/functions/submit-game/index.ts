import { admin, allowRequest, origins, required } from "../_shared/env.ts";
import { serve } from "../_shared/http.ts";
import { submitGame } from "./handler.ts";

declare const Deno: { serve(handler: (req: Request) => Promise<Response>): void };

const UNIQUE_VIOLATION = "23505";

Deno.serve(
  serve(origins(), required("HASH_SALT"), (body, caller) =>
    submitGame(body, caller, {
      salt: required("HASH_SALT"),
      allow: allowRequest,
      async findClass(code) {
        const { data, error } = await admin().from("classes").select("id").eq("code", code).maybeSingle();
        if (error) throw error;
        return data?.id ?? null;
      },
      async save(row) {
        const { error } = await admin().from("game_results").insert(row);
        if (error?.code === UNIQUE_VIOLATION) return false;
        if (error) throw error;
        return true;
      },
    }),
  ),
);
