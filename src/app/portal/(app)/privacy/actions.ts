"use server";

import { revalidatePath } from "next/cache";
import { requireSection } from "@/lib/dal";
import { getSql } from "@/lib/db";
import { audit } from "@/lib/users";

/** Closes a request. Erasure and withdrawal also delete that email from Connect. */
export async function closePrivacyRequest(formData: FormData) {
  const user = await requireSection("privacy");
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;

  const sql = await getSql();
  const [row] = await sql.query<{ email: string; kind: string }>(
    "select email, kind from privacy_requests where id = $1 and status = 'open'",
    [id],
  );
  if (!row) return;

  let erased = 0;
  if (row.kind === "erasure" || row.kind === "withdraw") {
    const gone = await sql.query<{ id: string }>("delete from connect_requests where lower(email) = lower($1) returning id", [row.email]);
    erased = gone.length;
  }
  await sql.query("update privacy_requests set status = 'closed', closed_at = now() where id = $1", [id]);
  await audit({
    actorId: user.id,
    actorEmail: user.email,
    action: "privacy_closed",
    targetEmail: row.email,
    detail: erased ? `${row.kind}; erased ${erased} connect record(s)` : row.kind,
  });
  revalidatePath("/portal/privacy");
}
