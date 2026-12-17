"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSection } from "@/lib/dal";
import { getSql } from "@/lib/db";
import { emailPrincipal } from "@/lib/principal-mail";
import { accessText, type HeldConnect } from "@/lib/privacy";
import { canManageRole, type Role } from "@/lib/rbac";
import { audit, setStatus } from "@/lib/users";

const back = (notice: string) => {
  revalidatePath("/portal/privacy");
  redirect(`/portal/privacy?notice=${notice}`);
};

async function held(email: string) {
  const sql = await getSql();
  const connect = await sql.query<{ name: string; organisation: string | null; phone: string | null; topic: string | null; note: string; slot_at: Date | null; whatsapp: boolean; consent_at: Date | null; consent_version: string | null }>(
    `select name, organisation, phone, topic, note, slot_at, whatsapp, consent_at, consent_version
     from connect_requests where lower(email) = lower($1) order by created_at`,
    [email],
  );
  const [seat] = await sql.query<{ id: string; role: Role; status: string; name: string }>(
    "select id, role, status, name from users where lower(email) = lower($1)",
    [email],
  );
  return { connect, seat: seat ?? null };
}

function pack(email: string, rows: Awaited<ReturnType<typeof held>>): string {
  const connect: HeldConnect[] = rows.connect.map((row) => ({
    name: row.name,
    organisation: row.organisation ?? "",
    phone: row.phone ?? "",
    topic: row.topic ?? "",
    note: row.note,
    slot: row.slot_at ? new Date(row.slot_at).toISOString().slice(0, 16).replace("T", " ") : "",
    whatsapp: row.whatsapp,
    consent: row.consent_at ? `${row.consent_version ?? "recorded"} on ${new Date(row.consent_at).toISOString().slice(0, 10)}` : "not recorded",
  }));
  const seat = rows.seat ? `${rows.seat.name}, ${rows.seat.role.replaceAll("_", " ")}, ${rows.seat.status}` : null;
  return accessText(connect, seat).replace("this email", email);
}

/** Sends the reply, applies correction or erasure, and closes the request. */
export async function fulfilRequest(formData: FormData) {
  const user = await requireSection("privacy");
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;

  const sql = await getSql();
  const [row] = await sql.query<{ email: string; kind: string; name: string }>(
    "select email, kind, name from privacy_requests where id = $1 and status = 'open'",
    [id],
  );
  if (!row) return;

  const before = await held(row.email);
  let reply = String(formData.get("reply") ?? "").trim();

  if (row.kind === "correction") {
    const name = String(formData.get("correctName") ?? "").trim();
    const organisation = String(formData.get("correctOrg") ?? "").trim();
    const phone = String(formData.get("correctPhone") ?? "").trim();
    if (name.length >= 2 && organisation.length >= 2 && /^[0-9+\-\s()]{8,20}$/.test(phone)) {
      await sql.query(
        "update connect_requests set name = $2, organisation = $3, phone = $4 where lower(email) = lower($1)",
        [row.email, name.slice(0, 120), organisation.slice(0, 200), phone],
      );
    }
  }

  let erased = 0;
  if (row.kind === "erasure" || row.kind === "withdraw") {
    const gone = await sql.query<{ id: string }>("delete from connect_requests where lower(email) = lower($1) returning id", [row.email]);
    erased = gone.length;
  }

  let seatClosed = false;
  if (formData.get("seat") === "yes" && before.seat && before.seat.status === "active" && before.seat.id !== user.id && canManageRole(user.role, before.seat.role)) {
    await setStatus(before.seat.id, "disabled");
    seatClosed = true;
    await audit({ actorId: user.id, actorEmail: user.email, action: "disabled", targetEmail: row.email, detail: "privacy request" });
  }

  if (!reply) {
    if (row.kind === "access") reply = pack(row.email, before);
    else if (row.kind === "erasure" || row.kind === "withdraw") reply = `We have erased ${erased} Connect record${erased === 1 ? "" : "s"} for ${row.email}.${seatClosed ? " The portal seat is closed." : ""}`;
    else reply = "We have acted on your request.";
  }
  reply = reply.slice(0, 4000);

  const sent = await emailPrincipal(row.email, "Your request to Boring PE", `Hello ${row.name},\n\n${reply}\n\nBoring PE`);
  await sql.query(
    "update privacy_requests set status = 'closed', reply = $2, replied_at = now(), closed_at = now() where id = $1",
    [id, reply],
  );
  await audit({
    actorId: user.id,
    actorEmail: user.email,
    action: "privacy_closed",
    targetEmail: row.email,
    detail: `${row.kind}; email ${sent ? "sent" : "not sent"}${erased ? `; erased ${erased}` : ""}${seatClosed ? "; seat closed" : ""}`,
  });
  back(sent ? "sent" : "kept");
}

/** Deletes Connect records older than 24 months. The notice says they are not kept once the purpose is over. */
export async function purgeOldConnect() {
  const user = await requireSection("privacy");
  const sql = await getSql();
  const gone = await sql.query<{ id: string }>(
    "delete from connect_requests where created_at < now() - interval '24 months' returning id",
  );
  await audit({ actorId: user.id, actorEmail: user.email, action: "privacy_closed", detail: `retention: erased ${gone.length} connect record(s) older than 24 months` });
  back("purged");
}
