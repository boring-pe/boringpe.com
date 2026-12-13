import { requireSection } from "@/lib/dal";
import { getSql } from "@/lib/db";
import { RIGHTS } from "@/lib/privacy";
import { closePrivacyRequest } from "./actions";

const card = "rounded-xl border border-slate-800 bg-slate-900";

const label = (kind: string) => RIGHTS.find((right) => right.id === kind)?.label ?? kind;

export default async function PrivacyPage() {
  await requireSection("privacy");
  const sql = await getSql();
  const open = await sql.query<{ id: string; email: string; name: string; kind: string; detail: string; created_at: Date }>(
    "select id, email, name, kind, detail, created_at from privacy_requests where status = 'open' order by created_at",
  );
  const closed = await sql.query<{ id: string; email: string; kind: string; closed_at: Date }>(
    "select id, email, kind, closed_at from privacy_requests where status = 'closed' order by closed_at desc limit 20",
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Privacy requests</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          People ask from the Legal page to see, correct or erase what Connect holds, to withdraw consent, or to complain. Reply to their email within 30 days. Erasure and withdrawal also delete that email from Connect. A portal seat is closed from Access, not from here.
        </p>
      </div>

      <section className={card}>
        <h2 className="border-b border-slate-800 px-5 py-4 text-sm font-semibold text-white">Open</h2>
        {open.length === 0 ? <p className="px-5 py-6 text-sm text-slate-500">None waiting.</p> : (
          <ul className="divide-y divide-slate-800">
            {open.map((row) => (
              <li key={row.id} className="space-y-3 px-5 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm text-white">{row.name} · {row.email}</p>
                  <p className="text-xs text-slate-500">{new Date(row.created_at).toISOString().slice(0, 16).replace("T", " ")} UTC</p>
                </div>
                <p className="text-sm text-blue-300">{label(row.kind)}</p>
                <p className="whitespace-pre-wrap text-sm text-slate-300">{row.detail}</p>
                <form action={closePrivacyRequest}>
                  <input type="hidden" name="id" value={row.id} />
                  <button type="submit" className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500">
                    {row.kind === "erasure" || row.kind === "withdraw" ? "Erase Connect records and close" : "Mark closed"}
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={card}>
        <h2 className="border-b border-slate-800 px-5 py-4 text-sm font-semibold text-white">Recently closed</h2>
        {closed.length === 0 ? <p className="px-5 py-6 text-sm text-slate-500">None yet.</p> : (
          <ul className="divide-y divide-slate-800">
            {closed.map((row) => (
              <li key={row.id} className="flex flex-wrap justify-between gap-2 px-5 py-3 text-sm text-slate-400">
                <span>{row.email} · {label(row.kind)}</span>
                <span>{row.closed_at ? new Date(row.closed_at).toISOString().slice(0, 10) : ""}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
