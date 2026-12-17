"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Mail, Send } from "lucide-react";
import { submitConnect, type ConnectState } from "./actions";
import { CONSENT_TEXT } from "@/lib/privacy";

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold tracking-wide text-white hover:bg-slate-800 disabled:opacity-60">
      {pending ? "Sending…" : "Send message"}
      <Send className="h-4 w-4" aria-hidden />
    </button>
  );
}

export function ConnectForm({ email, subject = "" }: { email: string; subject?: string }) {
  const [state, setState] = useState<ConnectState | null>(null);
  const [count, setCount] = useState(0);
  const topic = subject === "Founder advisory" ? "Boring Marrow" : subject;

  return (
    <div className="mx-auto grid w-full max-w-7xl overflow-hidden rounded-3xl border border-slate-800 md:grid-cols-[minmax(16rem,0.85fr)_1.15fr] md:items-stretch">
      <aside className="relative bg-slate-900 px-8 py-10 text-white sm:px-10 md:py-12">
        <p className="text-xs font-semibold tracking-[0.18em] text-blue-400">Contact us</p>
        <h1 className="mt-3 text-4xl tracking-tight sm:text-5xl">Let’s talk</h1>
        <div className="mt-4 h-px w-16 bg-blue-500" />
        <p className="mt-6 max-w-sm text-base leading-relaxed text-slate-300">
          A question about Boring PE, Boring Marrow or Impact Marrow. Write, and it comes straight here.
        </p>
        <a href={`mailto:${email}`} className="mt-10 flex items-start gap-3 text-sm">
          <Mail className="mt-0.5 h-4 w-4 text-blue-400" aria-hidden />
          <span>
            <span className="block text-[11px] font-semibold tracking-[0.16em] text-slate-500">Email</span>
            <span className="font-medium text-white">{email}</span>
          </span>
        </a>
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-slate-700/80" />
        <div className="pointer-events-none absolute -bottom-6 left-8 h-32 w-32 rounded-full border border-slate-700/60" />
      </aside>

      <div className="bg-[#f6f3ec] px-8 py-10 text-slate-900 sm:px-10 md:py-12">
        {state?.ok ? (
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500">Send a message</p>
            <h2 className="mt-3 text-2xl font-semibold">Received.</h2>
            <p className="mt-2 text-slate-600">Boring PE will reply to the email you gave.</p>
          </div>
        ) : (
          <form action={async (data) => setState(await submitConnect(state, data))} data-topic={topic}>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500">Send a message</p>
            <p className="mt-2 text-slate-600">It goes straight to Boring PE.</p>
            <label className="mt-6 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Full name <span className="text-blue-700">*</span>
              <input name="name" required maxLength={120} autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal tracking-normal text-slate-900 focus:border-slate-900 focus:outline-none" />
            </label>
            <label className="mt-5 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Email <span className="text-blue-700">*</span>
              <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal tracking-normal text-slate-900 focus:border-slate-900 focus:outline-none" />
            </label>
            <label className="mt-5 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Subject <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
              <input name="subject" maxLength={160} defaultValue={topic} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal tracking-normal text-slate-900 focus:border-slate-900 focus:outline-none" />
            </label>
            <label className="mt-5 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Message <span className="text-blue-700">*</span>
              <textarea name="message" required minLength={4} maxLength={2000} rows={6} onChange={(e) => setCount(e.target.value.length)} className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal tracking-normal text-slate-900 focus:border-slate-900 focus:outline-none" />
              <span className="mt-1 block text-right text-xs font-normal tracking-normal text-slate-400">{count} / 2000</span>
            </label>
            <label className="mt-2 flex items-start gap-2 text-sm font-normal normal-case tracking-normal text-slate-600">
              <input type="checkbox" name="consent" value="yes" required className="mt-1 accent-slate-900" />
              <span>{CONSENT_TEXT} <a href="/legal#privacy" className="underline underline-offset-4">Privacy policy</a>.</span>
            </label>
            {state && !state.ok ? <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p> : null}
            <div className="mt-5">
              <SendButton />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
