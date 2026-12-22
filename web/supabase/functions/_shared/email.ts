export interface Mail {
  to: string;
  subject: string;
  text: string;
  /** Na tuhle adresu půjde odpověď. */
  replyTo?: string;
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
        ...(replyTo && { replyTo: { email: replyTo } }),
      }),
    });
    if (!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
  };
}
