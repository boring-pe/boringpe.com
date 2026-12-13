/** The notice people agree to. Bump the version when the wording changes. */
export const NOTICE_VERSION = "2026-12-13";

export const CONSENT_TEXT =
  "I agree that Boring PE may keep my name, organisation, email and phone, and the note I write, only to reply to this request and keep a record of it. If I tick WhatsApp, Boring PE may message that number about this request. I can withdraw this from the Legal page.";

export const RIGHTS = [
  { id: "access", label: "See what you hold about me" },
  { id: "correction", label: "Correct something that is wrong" },
  { id: "erasure", label: "Erase what you no longer need" },
  { id: "withdraw", label: "Withdraw my consent" },
  { id: "nominate", label: "Name someone to act for me" },
  { id: "grievance", label: "Raise a grievance" },
] as const;

export type RightId = (typeof RIGHTS)[number]["id"];

export function isRight(value: string): value is RightId {
  return RIGHTS.some((right) => right.id === value);
}

export type HeldConnect = {
  name: string;
  organisation: string;
  phone: string;
  topic: string;
  note: string;
  slot: string;
  whatsapp: boolean;
  consent: string;
};

/** The plain-text pack sent when someone asks what is held. */
export function accessText(connect: HeldConnect[], seat: string | null): string {
  const lines = ["This is what Boring PE holds for this email.", ""];
  if (connect.length === 0) lines.push("Connect with Us: nothing.");
  else {
    lines.push("Connect with Us:");
    for (const row of connect) {
      lines.push(`- ${row.slot}: ${row.name}, ${row.organisation}, ${row.phone}, topic ${row.topic}${row.whatsapp ? ", WhatsApp allowed" : ""}. Consent ${row.consent}.`);
      if (row.note) lines.push(`  Note: ${row.note}`);
    }
  }
  lines.push(seat ? `Portal seat: ${seat}.` : "Portal seat: none.");
  return lines.join("\n");
}

