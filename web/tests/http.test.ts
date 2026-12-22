import { describe, expect, it, vi } from "vitest";
import { ok, serve } from "../supabase/functions/_shared/http";

const handler = vi.fn(async () => ok);
const app = serve(["https://web.test"], "sul", handler);
const post = (body: string, origin = "https://web.test") =>
  app(
    new Request("https://f.test", {
      method: "POST",
      body,
      headers: { origin, "x-forwarded-for": "1.2.3.4" },
    }),
  );

describe("obal funkcí", () => {
  it("pustí jen povolené adresy a IP předá jako otisk", async () => {
    const res = await post("{}");
    expect(res.headers.get("access-control-allow-origin")).toBe("https://web.test");
    expect(JSON.stringify(handler.mock.calls[0])).not.toContain("1.2.3.4");
    expect((await post("{}", "https://zly.test")).headers.get("access-control-allow-origin")).toBeNull();
  });
  it("vrátí srozumitelnou chybu", async () => {
    expect((await post("{")).status).toBe(400);
    expect((await post("x".repeat(20_001))).status).toBe(413);
    expect((await app(new Request("https://f.test"))).status).toBe(405);
    vi.spyOn(console, "error").mockImplementation(() => {});
    handler.mockRejectedValueOnce(new Error("tajné"));
    const res = await post("{}");
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain("tajné");
  });
});
