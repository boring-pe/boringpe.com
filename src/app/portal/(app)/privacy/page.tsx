import { ConfirmButton } from "../_shell/buttons";
import { requireSection } from "@/lib/dal";
import { getSql } from "@/lib/db";
import { accessText, RIGHTS, type HeldConnect } from "@/lib/privacy";
import { canManageRole, type Role } from "@/lib/rbac";
import { fulfilRequest, purgeOldConnect } from "./actions";

const card = "rounded-xl border border-slate-800 bg-slate-900";
const field = "mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white";

const label = (kind: string) => RIGHTS.find((right) => right.id === kind)?.label ?? kind;

const NOTICES: Record<string, string> = {
  sent: "The reply was emailed and the request is closed.",
  kept: "Email is not set up, so the reply was saved on the request and it is closed. Send it yourself from the text below.",
  purged: "Connect records older than 24 months were erased.",
};

export default async function PrivacyPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const user = await requireSection("privacy");
  const { notice } = await searchParams;
  const sql = await getSql();
  const open = await sql.query<{ id: string; email: string; name: string; phone: string | null; kind: string; detail: string; created_at: Date }>(
    "select id, email, name, phone, kind, detail, created_at from privacy_requests where status = 'open' order by created_at",
  );
  const emails = [...new Set(open.map((row) => row.email.toLowerCase()))];
  const connect = emails.length
    ? await sql.query<{ email: string; name: string; organisation: string | null; phone: string | null; topic: string | null; note: string; slot_at: Date | null; whatsapp: boolean; consent_at: Date | null; consent_version: string | null }>(
        `select email, name, organisation, phone, topic, note, slot_at, whatsapp, consent_at, consent_version
         from connect_requests where lower(email) = any($1::text[]) order by created_at`,
        [emails],
      )
    : [];
  const seats = emails.length
    ? await sql.query<{ id: string; email: string; name: string; role: Role; status: string }>(
        "select id, email, name, role, status from users where lower(email) = any($1::text[])",
        [emails],
      )
    : [];
  const closed = await sql.query<{ id: string; email: string; kind: string; reply: string; closed_at: Date }>(
    "select id, email, kind, reply, closed_at from privacy_requests where status = 'closed' order by closed_at desc limit 20",
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Privacy requests</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Each request shows what is held, then you correct it, erase it, or send it, and close. Erasure and withdrawal delete the Connect records. A portal seat is closed only if you tick that box, and never your own.
        </p>
      </div>
      {notice && NOTICES[notice] ? <p className="rounded-md border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm text-blue-200">{NOTICES[notice]}</p> : null}

      <section className={card}>
        <h2 className="border-b border-slate-800 px-5 py-4 text-sm font-semibold text-white">Open</h2>
        {open.length === 0 ? <p className="px-5 py-6 text-sm text-slate-500">None waiting.</p> : (
          <ul className="divide-y divide-slate-800">
            {open.map((row) => {
              const rows = connect.filter((item) => item.email.toLowerCase() === row.email.toLowerCase());
              const seat = seats.find((item) => item.email.toLowerCase() === row.email.toLowerCase()) ?? null;
              const held: HeldConnect[] = rows.map((item) => ({
                name: item.name,
                organisation: item.organisation ?? "",
                phone: item.phone ?? "",
                topic: item.topic ?? "",
                note: item.note,
                slot: item.slot_at ? new Date(item.slot_at).toISOString().slice(0, 16).replace("T", " ") : "",
                whatsapp: item.whatsapp,
                consent: item.consent_at ? `${item.consent_version ?? "recorded"} on ${new Date(item.consent_at).toISOString().slice(0, 10)}` : "not recorded",
              }));
              const seatLine = seat ? `${seat.name}, ${seat.role.replaceAll("_", " ")}, ${seat.status}` : null;
              const latest = rows[rows.length - 1];
              const canCloseSeat = Boolean(seat && seat.status === "active" && seat.id !== user.id && canManageRole(user.role, seat.role));
              return (
                <li key={row.id} className="space-y-4 px-5 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm text-white">{row.name} · {row.email}{row.phone ? ` · ${row.phone}` : ""}</p>
                    <p className="text-xs text-slate-500">{new Date(row.created_at).toISOString().slice(0, 16).replace("T", " ")} UTC</p>
                  </div>
                  <p className="text-sm text-blue-300">{label(row.kind)}</p>
                  <p className="whitespace-pre-wrap text-sm text-slate-300">{row.detail}</p>
                  <pre className="whitespace-pre-wrap rounded-md bg-slate-950 p-3 text-xs text-slate-400">{accessText(held, seatLine)}</pre>
                  <form action={fulfilRequest} className="space-y-3">
                    <input type="hidden" name="id" value={row.id} />
                    {row.kind === "correction" && latest ? (
                      <div className="grid gap-3 sm:grid-cols-3">
                        <label className="text-xs text-slate-400">Name<input name="correctName" defaultValue={latest.name} className={field} /></label>
                        <label className="text-xs text-slate-400">Organisation<input name="correctOrg" defaultValue={latest.organisation ?? ""} className={field} /></label>
                        <label className="text-xs text-slate-400">Phone<input name="correctPhone" defaultValue={latest.phone ?? ""} className={field} /></label>
                      </div>
                    ) : null}
                    <label className="block text-xs text-slate-400">
                      Reply, emailed to them
                      <textarea name="reply" rows={5} maxLength={4000} defaultValue={row.kind === "access" ? accessText(held, seatLine) : ""} className={field} />
                    </label>
                    {canCloseSeat ? (
                      <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" name="seat" value="yes" className="accent-blue-500" />
                        Also close the portal seat
                      </label>
                    ) : null}
                    <button type="submit" className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500">
                      {row.kind === "erasure" || row.kind === "withdraw" ? "Erase, reply and close" : "Reply and close"}
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className={card}>
        <h2 className="border-b border-slate-800 px-5 py-4 text-sm font-semibold text-white">Recently closed</h2>
        {closed.length === 0 ? <p className="px-5 py-6 text-sm text-slate-500">None yet.</p> : (
          <ul className="divide-y divide-slate-800">
            {closed.map((row) => (
              <li key={row.id} className="space-y-2 px-5 py-3 text-sm text-slate-400">
                <div className="flex flex-wrap justify-between gap-2">
                  <span>{row.email} · {label(row.kind)}</span>
                  <span>{row.closed_at ? new Date(row.closed_at).toISOString().slice(0, 10) : ""}</span>
                </div>
                {row.reply ? <p className="whitespace-pre-wrap text-xs text-slate-500">{row.reply}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <form action={purgeOldConnect}>
        <ConfirmButton title="Erase old Connect records" body="This deletes Connect with Us records older than 24 months. It cannot be undone." confirm="Erase them">
          Erase Connect records older than 24 months
        </ConfirmButton>
      </form>
    </div>
  );
}
