import { describe, expect, it, vi } from "vitest";
import { autoPlay, balancedPlayer, newGame, replay, type GameLog } from "../../minihra/engine/index";
import { submitGame, type Deps } from "../supabase/functions/submit-game/handler";
import { confirmNewsletter } from "../supabase/functions/confirm-newsletter/handler";

const { log } = autoPlay({ seed: 7, career: "prace", housing: "spolubydleni" }, balancedPlayer);
const caller = { ipHash: "otisk" };
function deps(change: Partial<Deps> = {}) {
  return {
    salt: "sul",
    allow: vi.fn(async () => true),
    findClass: vi.fn(async () => "id-tridy" as string | null),
    save: vi.fn(async () => true),
    ...change,
  } satisfies Deps;
}

describe("submit-game", () => {
  it("spočítá skóre sám a nevěří tomu, co pošle hráč", async () => {
    const d = deps();
    expect((await submitGame({ log: { ...log, score: 100 }, score: 100 }, caller, d)).status).toBe(200);
    const row = vi.mocked(d.save).mock.calls[0][0];
    expect(row.score).toBe(replay(log as GameLog).score);
    expect(row).not.toHaveProperty("nickname");
    expect(Object.keys(row.decisions as object)).toEqual(["career", "housing", "years"]);
  });

  it("u třídy uloží přezdívku a otisk zařízení, nad limit se hra do ligy nepočítá", async () => {
    const d = deps({ allow: vi.fn(async (key: string) => !key.startsWith("league")) });
    await submitGame({ log, classCode: "ABC234", nickname: " Eva ", deviceId: "x" }, caller, d);
    const row = vi.mocked(d.save).mock.calls[0][0];
    expect(row).toMatchObject({ class_id: "id-tridy", nickname: "Eva", counts_for_league: false });
    expect(row.device_hash).not.toBe("x");
  });

  it("započítá volby, které něco stály", async () => {
    const setup = { career: "prace", housing: "spolubydleni" } as const;
    const seed = Array.from({ length: 50 }, (_, i) => i).find((n) =>
      newGame({ seed: n, ...setup }).events.includes("sms"),
    )!;
    const tricked = autoPlay(
      { seed, ...setup },
      {
        ...balancedPlayer,
        choose: (s) => (s.events[s.year] === "sms" ? "kliknout" : balancedPlayer.choose(s)),
      },
    ).log;
    const d = deps();
    await submitGame({ log: tricked }, caller, d);
    expect(vi.mocked(d.save).mock.calls[0][0].mistakes).toContainEqual({ event: "sms", choice: "kliknout" });
  });

  it.each([
    ["nedohraná hra", { log: { ...log, years: log.years.slice(1) } }, {}, 422],
    ["nesmysl místo hry", { log: null }, {}, 422],
    [
      "podvržené rozdělení",
      { log: { ...log, years: log.years.map((y) => ({ ...y, invest: 500 })) } },
      {},
      422,
    ],
    ["špatný kód", { log, classCode: "abc", nickname: "Eva", deviceId: "x" }, {}, 422],
    [
      "neznámá třída",
      { log, classCode: "ABC234", nickname: "Eva", deviceId: "x" },
      { findClass: async () => null },
      404,
    ],
    ["limit sítě", { log }, { allow: async () => false }, 429],
  ])("odmítne: %s", async (_, body, change, status) => {
    const d = deps(change);
    expect((await submitGame(body, caller, d)).status).toBe(status);
    expect(d.save).not.toHaveBeenCalled();
  });
});

describe("confirm-newsletter", () => {
  const token = "11111111-2222-4333-8444-555555555555";
  const d = { confirm: vi.fn(async () => true), unsubscribe: vi.fn(async () => false) };
  it("potvrdí, pozná neplatný odkaz a odmítne nesmysl", async () => {
    expect((await confirmNewsletter({ token, action: "potvrdit" }, d)).status).toBe(200);
    expect((await confirmNewsletter({ token, action: "odhlasit" }, d)).status).toBe(404);
    expect((await confirmNewsletter({ token: "x", action: "potvrdit" }, d)).status).toBe(400);
    expect((await confirmNewsletter({ token, action: "smazat" }, d)).status).toBe(400);
  });
});
