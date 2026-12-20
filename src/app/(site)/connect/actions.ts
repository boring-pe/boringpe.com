"use server";

import { getSql } from "@/lib/db";
import { NOTICE_VERSION } from "@/lib/privacy";

export type ConnectState = { ok: true } | { ok: false; error: string };

export async function submitConnect(_: ConnectState | null, formData: FormData): Promise<ConnectState> {
  if (String(formData.get("website") ?? "").trim() !== "") return { ok: true };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2 || name.length > 120) return { ok: false, error: "Enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { ok: false, error: "Enter a valid email." };
  if (!/^[0-9+\-\s()]{8,20}$/.test(phone)) return { ok: false, error: "Enter a mobile number." };
  if (subject.length > 160) return { ok: false, error: "Keep the subject under 160 characters." };
  if (message.length < 4 || message.length > 2000) return { ok: false, error: "Write a message, in under 2,000 characters." };
  if (formData.get("consent") !== "yes") return { ok: false, error: "Tick the box to agree before we can keep these details." };

  const sql = await getSql();
  await sql.query(
    `insert into connect_requests (name, organisation, email, phone, topic, note, slot_at, whatsapp, consent_at, consent_version)
     values ($1, null, $2, $3, $4, $5, null, false, now(), $6)`,
    [name, email, phone, subject || null, message, NOTICE_VERSION],
  );
  return { ok: true };
}
