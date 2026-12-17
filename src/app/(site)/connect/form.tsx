"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { submitConnect, type ConnectState } from "./actions";
import { CONSENT_TEXT } from "@/lib/privacy";

const field = "mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-base text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none";

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="h-11 rounded-md bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60">
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

export function ConnectForm({ subject = "" }: { subject?: string }) {
  const [state, setState] = useState<ConnectState | null>(null);
  const [count, setCount] = useState(0);
  const topic = subject === "Founder advisory" ? "Boring Marrow" : subject;

  if (state?.ok) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <h2 className="text-2xl text-white">Received.</h2>
        <p className="mt-3 text-slate-400">Boring PE will reply to the email you gave.</p>
      </div>
    );
  }

  return (
    <form action={async (data) => setState(await submitConnect(state, data))} data-topic={topic} className="rounded-xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Send a message</p>
      <p className="mt-2 text-sm text-slate-400">It goes straight to Boring PE.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-slate-300">
          Full name <span className="text-blue-400">*</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm text-slate-300">
          Email <span className="text-blue-400">*</span>
          <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={field} />
        </label>
      </div>
      <label className="mt-4 block text-sm text-slate-300">
        Subject <span className="text-slate-500">(optional)</span>
        <input name="subject" maxLength={160} defaultValue={topic} className={field} />
      </label>
      <label className="mt-4 block text-sm text-slate-300">
        Message <span className="text-blue-400">*</span>
        <textarea name="message" required minLength={4} maxLength={2000} rows={6} onChange={(e) => setCount(e.target.value.length)} className={field} />
        <span className="mt-1 block text-right text-xs text-slate-500">{count} / 2000</span>
      </label>
      <label className="mt-2 flex items-start gap-2 text-sm text-slate-400">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 accent-blue-500" />
        <span>{CONSENT_TEXT} <a href="/legal#privacy" className="text-blue-400 underline underline-offset-4">Privacy policy</a>.</span>
      </label>
      {state && !state.ok ? <p className="mt-3 text-sm text-red-400" role="alert">{state.error}</p> : null}
      <div className="mt-5">
        <SendButton />
      </div>
    </form>
  );
}
