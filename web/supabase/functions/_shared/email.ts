export interface Mail {
  to: string;
  subject: string;
  text: string;
  /** Na tuhle adresu půjde odpověď. */
  replyTo?: string;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/**
 * HTML podoba e-mailu: bílá účtenka na zeleném poli. Vzniká z téhož textu jako prostá verze,
 * takže se nemůžou rozejít. Odkaz na samostatném řádku se změní v tlačítko.
 */
export function receipt(subject: string, text: string): string {
  const blocks = text.split("\n\n").map((block) => {
    const lines = block
      .split("\n")
      .map((line) =>
        /^https?:\/\/\S+$/.test(line)
          ? `<a href="${escape(line)}" style="display:inline-block;margin-top:12px;padding:14px 24px;background:#FFD84D;color:#14221C;font-weight:bold;text-decoration:none;border-radius:999px">${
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
<body style="margin:0;background:#0B4F3C"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#FFFFFF;color:#14221C;font:17px/1.5 Arial,Helvetica,sans-serif">
<tr><td style="padding:28px 28px 18px;border-bottom:2px dashed #14221C;font:bold 28px/1 'Arial Narrow',Arial,sans-serif">I<span style="background:#FFD84D;padding:2px 6px">4</span>F</td></tr>
<tr><td style="padding:26px 28px 6px"><h1 style="margin:0 0 18px;font:bold 30px/1.1 'Arial Narrow',Arial,sans-serif;text-transform:uppercase">${escape(subject)}</h1>${blocks.join("")}</td></tr>
<tr><td style="padding:16px 28px 26px;border-top:2px dashed #14221C;font-size:15px">Celkem: 0 Kč. Nic neprodáváme a e-mailem nikdy nechceme heslo ani číslo karty.</td></tr>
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
