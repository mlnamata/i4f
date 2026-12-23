import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const API = "https://test.supabase.co/functions/v1/";

/** Napodobí Turnstile a server. Vrací odeslaná těla požadavků. */
async function fake(page: Page, reply: { status?: number; body: object } = { body: { ok: true } }) {
  const sent: Record<string, unknown>[] = [];
  await page.route("https://challenges.cloudflare.com/**", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: `window.turnstile={render:(el,o)=>{setTimeout(()=>o.callback("token"),50);return "1"},remove(){}}`,
    }),
  );
  await page.route(`${API}**`, async (r) => {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "authorization, content-type, apikey",
    };
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers });
    sent.push(r.request().postDataJSON() as Record<string, unknown>);
    await r.fulfill({ status: reply.status ?? 200, headers, json: reply.body });
  });
  return sent;
}

test("prázdná objednávka ukáže chyby a po opravě zmizí", async ({ page }) => {
  await fake(page);
  await page.goto("/skoly");
  await page.getByRole("button", { name: "Odeslat objednávku" }).click();
  const school = page.getByLabel("Název školy");
  await expect(school).toBeFocused();
  await expect(school).toHaveAttribute("aria-invalid", "true");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await school.fill("Gymnázium");
  await expect(school).toHaveAttribute("aria-invalid", "false");
});

test("přihláška do týmu projde a řekne, co bude dál", async ({ page }) => {
  const sent = await fake(page);
  await page.goto("/zapoj-se");
  await page.getByLabel("Jméno").fill("Jana Testová");
  await page.getByLabel("E-mail").fill("jana@example.com");
  await page.getByLabel("Role").selectOption({ index: 1 });
  await page.getByLabel("Ano", { exact: true }).check();
  const consent = page.getByRole("checkbox");
  if (await consent.count()) await consent.check();
  await page.getByRole("button", { name: "Odeslat přihlášku" }).click();
  await expect(page.getByRole("status")).toContainText("Přijato");
  await expect(page.getByRole("status")).toBeFocused();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ turnstileToken: "token", website: "" });
});

test("výpadek serveru nechá vyplněný text na místě", async ({ page }) => {
  await fake(page, { status: 500, body: { ok: false } });
  await page.goto("/kontakt");
  for (const field of await page.locator("form input:visible, form textarea").all()) {
    const type = await field.getAttribute("type");
    if (type === "checkbox") await field.check();
    else await field.fill(type === "email" ? "jana@example.com" : "Dobrý den, píšu kvůli testu webu.");
  }
  for (const field of await page.locator("form select").all()) await field.selectOption({ index: 1 });
  await page.getByRole("button", { name: "Odeslat zprávu" }).click();
  await expect(page.getByRole("alert")).toContainText("Nepodařilo se to odeslat");
  await expect(page.getByLabel("E-mail")).toHaveValue("jana@example.com");
});

test("zablokovaná ochrana proti robotům se vysvětlí", async ({ page }) => {
  await fake(page);
  await page.route("https://challenges.cloudflare.com/**", (r) => r.abort());
  await page.goto("/#novinky");
  const form = page.locator("#novinky");
  await form.getByLabel("E-mail").fill("jana@example.com");
  await form.getByLabel("Kdo jsi").selectOption("student");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Odebírat novinky" }).click();
  await expect(form.getByRole("alert")).toContainText("ochrana proti robotům", { timeout: 15_000 });
});

test("odběr novinek jde potvrdit i zrušit", async ({ page }) => {
  const sent = await fake(page);
  await page.goto("/newsletter?token=abc&akce=potvrdit");
  await page.getByRole("button", { name: "Potvrdit odběr" }).click();
  await expect(page.getByText("Potvrzeno")).toBeVisible();
  await page.goto("/newsletter?token=abc&akce=odhlasit");
  await page.getByRole("button", { name: "Odhlásit se" }).click();
  await expect(page.getByText("Zrušeno")).toBeVisible();
  expect(sent.map((s) => s.action)).toEqual(["potvrdit", "odhlasit"]);
});

test("neplatný odkaz z e-mailu to přizná", async ({ page }) => {
  await fake(page, { status: 400, body: { ok: false } });
  await page.goto("/newsletter");
  await expect(page.getByRole("heading", { name: "Odkaz se cestou utrhl" })).toBeVisible();
  await page.goto("/newsletter?token=stary");
  await page.getByRole("button", { name: "Potvrdit odběr" }).click();
  await expect(page.getByText("Odkaz už neplatí")).toBeVisible();
});
