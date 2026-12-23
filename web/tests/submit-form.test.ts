import { receipt } from "../supabase/functions/_shared/email";
import { describe, expect, it, vi } from "vitest";
import { submitForm, type Deps } from "../supabase/functions/submit-form/handler";

const caller = { ipHash: "otisk" };
function deps(change: Partial<Deps> = {}) {
  return {
    siteUrl: "https://web.test",
    teamEmail: "tym@web.test",
    allow: vi.fn(async () => true),
    verifyHuman: vi.fn(async () => true),
    insert: vi.fn(async () => {}),
    subscribe: vi.fn(async () => "token-1" as string | null),
    mail: vi.fn(async () => {}),
    ...change,
  } satisfies Deps;
}
const workshop = {
  school_name: "Gymnázium Test",
  city: "Plzeň",
  contact_name: "Jana Nová",
  contact_email: " Jana@Skola.CZ ",
  grade: "3. SŠ",
  student_count: "28",
  module: "dluhy",
  consent: true,
};
const send = (form: string, data: object, d: Deps, extra = {}) =>
  submitForm({ form, data, turnstileToken: "t", website: "", ...extra }, caller, d);

describe("submit-form", () => {
  it("uloží objednávku se zněním souhlasu a napíše oběma stranám", async () => {
    const d = deps();
    expect(await send("workshop", workshop, d)).toEqual({ status: 200, body: { ok: true } });
    expect(d.insert).toHaveBeenCalledWith(
      "workshop_requests",
      expect.objectContaining({
        contact_email: "jana@skola.cz",
        student_count: 28,
        consent_text: expect.stringContaining("workshopu"),
      }),
    );
    const row = vi.mocked(d.insert).mock.calls[0][1];
    expect(row).not.toHaveProperty("consent");
    expect(vi.mocked(d.mail).mock.calls.map(([m]) => m.to)).toEqual(["jana@skola.cz", "tym@web.test"]);
  });

  it("výpadek e-mailu nezahodí uloženou objednávku", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const d = deps({ mail: vi.fn(async () => Promise.reject(new Error("výpadek"))) });
    expect((await send("workshop", workshop, d)).body.ok).toBe(true);
  });

  it("robotovi v pasti odpoví ok, ale nic neuloží", async () => {
    const d = deps();
    expect((await send("workshop", workshop, d, { website: "http://spam" })).body.ok).toBe(true);
    expect(d.insert).not.toHaveBeenCalled();
  });

  it.each([
    ["neznámý formulář", "neco", workshop, {}, 400],
    ["vlastnost objektu místo formuláře", "constructor", workshop, {}, 400],
    ["překročený limit", "workshop", workshop, { allow: async () => false }, 429],
    ["neověřený člověk", "workshop", workshop, { verifyHuman: async () => false }, 403],
    ["bez souhlasu", "workshop", { ...workshop, consent: false }, {}, 422],
    ["neznámý modul", "workshop", { ...workshop, module: "xyz" }, {}, 422],
  ])("odmítne: %s", async (_, form, data, change, status) => {
    const d = deps(change);
    expect((await send(form, data, d)).status).toBe(status);
    expect(d.insert).not.toHaveBeenCalled();
  });

  it("newsletter pošle odkaz k potvrzení, u platného odběru mlčí", async () => {
    const data = { email: "a@b.cz", audience: "student", consent: true };
    const fresh = deps();
    await send("newsletter", data, fresh);
    expect(vi.mocked(fresh.mail).mock.calls[0][0].text).toContain(
      "https://web.test/newsletter?token=token-1&akce=potvrdit",
    );
    const known = deps({ subscribe: vi.fn(async () => null) });
    expect((await send("newsletter", data, known)).body.ok).toBe(true);
    expect(known.mail).not.toHaveBeenCalled();
  });
});

describe("e-mail v HTML", () => {
  it("má stejný text jako prostá verze, tlačítka místo adres a ošetřené znaky", () => {
    const html = receipt(
      "Test",
      "Ahoj <b>,\n\npotvrď tady:\nhttps://web.test/newsletter?token=1&akce=potvrdit",
    );
    expect(html).toContain("Ahoj &lt;b>,");
    expect(html).toContain('href="https://web.test/newsletter?token=1&amp;akce=potvrdit"');
    expect(html).toContain(">Potvrdit odběr</a>");
    expect(html).not.toContain("<b>");
  });
});
