"use server";

import { getSql } from "@/lib/db";
import { isRight } from "@/lib/privacy";
import { hit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/security-calc";
import { headers } from "next/headers";

export type PrivacyState = { ok: true } | { ok: false; error: string };

export async function submitPrivacyRequest(_: PrivacyState | null, formData: FormData): Promise<PrivacyState> {
  if (String(formData.get("website") ?? "").trim() !== "") return { ok: true };

  const h = await headers();
  const ip = clientIp((name) => h.get(name));
  if (!(await hit("privacy", ip, "privacy request")).ok) return { ok: false, error: "Too many requests from here. Try again in an hour." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const kind = String(formData.get("kind") ?? "");
  const detail = String(formData.get("detail") ?? "").trim();

  if (name.length < 2 || name.length > 120) return { ok: false, error: "Enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { ok: false, error: "Enter the email you used with us." };
  if (!/^[0-9+\-\s()]{8,20}$/.test(phone)) return { ok: false, error: "Enter a mobile number." };
  if (!isRight(kind)) return { ok: false, error: "Choose what you are asking for." };
  if (detail.length < 4 || detail.length > 1000) return { ok: false, error: "Say briefly what you want, in under 1,000 characters." };

  const sql = await getSql();
  await sql.query(
    `insert into privacy_requests (email, name, kind, detail, phone) values ($1, $2, $3, $4, $5)`,
    [email, name, kind, detail, phone],
  );
  return { ok: true };
}
