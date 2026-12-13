import { credentials } from "./integrations";

/** Emails a person about their own data. No portal link. Returns false when email is not set up. */
export async function emailPrincipal(to: string, subject: string, text: string): Promise<boolean> {
  const hub = await credentials("resend").catch(() => null);
  const key = hub?.apiKey || process.env.AUTH_RESEND_KEY;
  const from = hub?.from || process.env.AUTH_EMAIL_FROM;
  if (!key || !from) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
