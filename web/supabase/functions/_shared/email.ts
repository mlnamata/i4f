import { C } from "./barvy.ts";

export interface Mail {
  to: string;
  subject: string;
  text: string;
  /** Na tuhle adresu půjde odpověď. */
  replyTo?: string;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/**
 * HTML podoba e-mailu: bílý list na klidné ploše. Vzniká z téhož textu jako prostá verze,
 * takže se nemůžou rozejít. Odkaz na samostatném řádku se změní v tlačítko.
 */
export function receipt(subject: string, text: string): string {
  const blocks = text.split("\n\n").map((block) => {
    const lines = block
      .split("\n")
      .map((line) =>
        /^https?:\/\/\S+$/.test(line)
          ? `<a href="${escape(line)}" style="display:inline-block;margin-top:12px;padding:14px 24px;background:${C.button};color:${C.onbutton};font-weight:bold;text-decoration:none;border-radius:8px">${
              line.includes("akce=odhlasit")
                ? "Odhlásit novinky"
                : line.includes("akce=potvrdit")
                  ? "Potvrdit odběr"
                  : "Otevřít"
            }</a>`
          : escape(line),
      );
    return `<p style="margin:0 0 18px">${lines.join("<br>")}</p>`;
  });
  return `<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escape(subject)}</title></head>
<body style="margin:0;background:${C.mist}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${C.paper};border:1px solid ${C.border};border-radius:12px;color:${C.ink};font:17px/1.5 Arial,Helvetica,sans-serif">
<tr><td style="padding:28px 32px 20px;border-bottom:1px solid ${C.border};font:bold 26px/1 Arial,Helvetica,sans-serif">I<span style="background:${C.spark};padding:2px 6px;border-radius:4px">4</span>F</td></tr>
<tr><td style="padding:28px 32px 8px"><h1 style="margin:0 0 18px;font:bold 26px/1.2 Arial,Helvetica,sans-serif">${escape(subject)}</h1>${blocks.join("")}</td></tr>
<tr><td style="padding:18px 32px 26px;border-top:1px solid ${C.border};color:${C.muted};font-size:15px">Nic neprodáváme a e-mailem nikdy nechceme heslo ani číslo karty.</td></tr>
</table></td></tr></table></body></html>`;
}

/** Odešle e-mail přes Brevo (data v EU). */
export function brevo(apiKey: string, from: string) {
  return async ({ to, subject, text, replyTo }: Mail) => {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: "Invest4Future", email: from },
        to: [{ email: to }],
        subject,
        textContent: text,
        htmlContent: receipt(subject, text),
        ...(replyTo && { replyTo: { email: replyTo } }),
      }),
    });
    if (!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
  };
}
