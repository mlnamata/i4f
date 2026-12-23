import { CONSENTS } from "../_shared/consents.ts";
import type { Mail } from "../_shared/email.ts";
import { fail, ok, type Caller, type Reply } from "../_shared/http.ts";
import { SCHEMAS, type FormData, type FormName } from "../_shared/schemas.ts";

export interface Deps {
  siteUrl: string;
  teamEmail: string;
  allow: (key: string, max: number, minutes: number) => Promise<boolean>;
  verifyHuman: (token: string) => Promise<boolean>;
  insert: (table: string, row: Record<string, unknown>) => Promise<void>;
  /** Uloží odběratele. Vrátí odkaz k potvrzení, nebo null, když už odběr platí. */
  subscribe: (row: { email: string; audience: string; consent_text: string }) => Promise<string | null>;
  mail: (mail: Mail) => Promise<void>;
}

const TABLES = {
  workshop: { table: "workshop_requests", label: "Objednávka workshopu" },
  partner: { table: "partner_leads", label: "Poptávka partnera" },
  volunteer: { table: "volunteers", label: "Přihláška do I4F" },
  contact: { table: "contact_messages", label: "Zpráva z webu" },
} as const;

const SIGN = "\n\nTým Invest4Future";
const CONFIRMATIONS = {
  workshop: {
    subject: "Objednávku workshopu máme",
    text: "Dobrý den,\n\ndíky za objednávku workshopu I4F. Do pěti pracovních dnů se ozveme a domluvíme termín.\n\nMezitím si můžete hru vyzkoušet sami, zabere asi čtvrt hodiny. Metodika a pracovní listy jsou na webu v sekci Ke stažení.",
  },
  partner: {
    subject: "Vaši poptávku máme",
    text: "Dobrý den,\n\ndíky za zájem o partnerství s I4F. Do pěti pracovních dnů pošleme návrh termínu schůzky a nabídku s cenami.",
  },
  volunteer: {
    subject: "Přihláška dorazila",
    text: "Ahoj,\n\ndíky za přihlášku do I4F. Do týdne ti napíšeme a domluvíme si čtvrt hodiny online.\n\nPříručka pro tvoji roli je už teď na webu v sekci Ke stažení.",
  },
  contact: {
    subject: "Vaše zpráva dorazila",
    text: "Dobrý den,\n\nzprávu máme a do pěti pracovních dnů na ni odpovíme.",
  },
} as const;

export async function submitForm(body: unknown, caller: Caller, deps: Deps): Promise<Reply> {
  const { form, data, turnstileToken, website } = (body ?? {}) as Record<string, unknown>;

  // Past na roboty: člověk pole nevidí. Robot dostane stejnou odpověď jako při úspěchu.
  if (website) return ok;
  if (typeof form !== "string" || !Object.hasOwn(SCHEMAS, form))
    return fail(400, "Tenhle formulář neznáme. Obnovte stránku.");
  const name = form as FormName;

  if (!(await deps.allow(`form:${caller.ipHash}`, 5, 10)))
    return fail(429, "Z tohohle připojení přišlo moc formulářů. Další půjde poslat za deset minut.");
  if (typeof turnstileToken !== "string" || !(await deps.verifyHuman(turnstileToken)))
    return fail(403, "Nepodařilo se ověřit, že nejste robot. Obnovte stránku a zkuste to znovu.");

  const parsed = SCHEMAS[name].safeParse(data);
  if (!parsed.success) return fail(422, parsed.error.issues[0].message);

  if (name === "newsletter") {
    const { email, audience } = parsed.data as FormData<"newsletter">;
    const token = await deps.subscribe({ email, audience, consent_text: CONSENTS.newsletter });
    // Stejná odpověď pro nový i existující e-mail, aby web neprozradil, kdo novinky odebírá.
    if (token) await deps.mail(newsletterMail(deps.siteUrl, email, token));
    return ok;
  }

  const { consent, ...row } = parsed.data as Record<string, unknown> & { consent?: true };
  const { table, label } = TABLES[name];
  await deps.insert(table, {
    ...row,
    ...(consent && { consent_text: CONSENTS[name as keyof typeof CONSENTS] }),
  });

  // Data jsou uložená. Když e-mail nevyjde, formulář se kvůli tomu nevrací jako chyba.
  const sender = String(row.email ?? row.contact_email);
  const results = await Promise.allSettled([
    deps.mail({ to: sender, subject: CONFIRMATIONS[name].subject, text: CONFIRMATIONS[name].text + SIGN }),
    deps.mail({
      to: deps.teamEmail,
      subject: label,
      text: Object.entries(row)
        .map(([key, value]) => `${key}: ${String(value)}`)
        .join("\n"),
      replyTo: sender,
    }),
  ]);
  for (const r of results) if (r.status === "rejected") console.error(r.reason);
  return ok;
}

function newsletterMail(siteUrl: string, email: string, token: string): Mail {
  const link = (action: string) => `${siteUrl}/newsletter?token=${token}&akce=${action}`;
  return {
    to: email,
    subject: "Potvrď odběr novinek I4F",
    text: `Ahoj,\n\nna webu Invest4Future někdo zadal tvůj e-mail k odběru novinek. Jestli jsi to byl nebo byla ty, potvrď odběr tady:\n${link("potvrdit")}\n\nJestli ne, nic nedělej. Bez potvrzení ti nic posílat nebudeme a adresu do 30 dnů smažeme.\n\nOdhlásit se můžeš kdykoli tady:\n${link("odhlasit")}${SIGN}`,
  };
}
