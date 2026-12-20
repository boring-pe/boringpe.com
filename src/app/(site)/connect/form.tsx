"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { submitConnect, type ConnectState } from "./actions";
import { CONSENT_TEXT, RIGHTS } from "@/lib/privacy";
import { submitPrivacyRequest } from "../legal/actions";

const input = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal tracking-normal text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none";

function SendButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="inline-flex h-10 items-center rounded-full bg-slate-900 px-5 text-sm font-semibold tracking-wide text-white hover:bg-slate-800 disabled:opacity-60">
      {pending ? "Sending…" : label}
    </button>
  );
}

export function ConnectForm({ subject = "" }: { subject?: string }) {
  const [mode, setMode] = useState<"contact" | "dpdp">("contact");
  const [state, setState] = useState<ConnectState | null>(null);
  const [count, setCount] = useState(0);
  const topic = subject === "Founder advisory" ? "Boring Marrow" : subject;

  function choose(next: "contact" | "dpdp") {
    setMode(next);
    setState(null);
    setCount(0);
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 md:grid-cols-[minmax(12rem,0.78fr)_1.22fr]">
      <aside className="relative bg-slate-900 px-6 py-5 text-white sm:px-7">
        <p className="text-xs font-semibold tracking-[0.18em] text-blue-400">Connect with Us</p>
        <h1 className="mt-2 text-2xl tracking-tight">Let’s Do Business.</h1>
        <div className="mt-3 h-px w-16 bg-blue-500" />
        <div className="relative z-10 mt-5 flex flex-col gap-2">
          <button type="button" onClick={() => choose("contact")} aria-pressed={mode === "contact"} className={`rounded-full px-4 py-2.5 text-left text-sm font-semibold ${mode === "contact" ? "bg-blue-600 text-white" : "border border-slate-700 text-slate-300 hover:text-white"}`}>
            Contact with Us
          </button>
          <button type="button" onClick={() => choose("dpdp")} aria-pressed={mode === "dpdp"} className={`rounded-full px-4 py-2.5 text-left text-sm font-semibold ${mode === "dpdp" ? "bg-blue-600 text-white" : "border border-slate-700 text-slate-300 hover:text-white"}`}>
            DPDP Act Request
          </button>
        </div>
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-slate-700/80" />
        <div className="pointer-events-none absolute -bottom-6 left-8 h-32 w-32 rounded-full border border-slate-700/60" />
      </aside>

      <div className="bg-[#f6f3ec] px-6 py-5 text-slate-900 sm:px-7">
        {state?.ok ? (
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500">{mode === "contact" ? "Contact with Us" : "DPDP Act Request"}</p>
            <h2 className="mt-3 text-2xl font-semibold">Received.</h2>
            <p className="mt-2 text-slate-600">Boring PE will reply to the email you gave.</p>
          </div>
        ) : mode === "contact" ? (
          <form action={async (data) => setState(await submitConnect(state, data))} data-topic={topic} key="contact">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Full name <span className="text-blue-700">*</span>
                <input name="name" required maxLength={120} autoComplete="name" className={input} />
              </label>
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Email <span className="text-blue-700">*</span>
                <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={input} />
              </label>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Mobile no. <span className="text-blue-700">*</span>
                <input name="phone" type="tel" required maxLength={20} autoComplete="tel" inputMode="tel" placeholder="+91" className={input} />
              </label>
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Subject <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
                <input name="subject" maxLength={160} defaultValue={topic} className={input} />
              </label>
            </div>
            <label className="mt-3 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Message <span className="text-blue-700">*</span>
              <textarea name="message" required minLength={4} maxLength={2000} rows={3} onChange={(e) => setCount(e.target.value.length)} className={`${input} resize-y`} />
              <span className="mt-1 block text-right text-xs font-normal tracking-normal text-slate-400">{count} / 2000</span>
            </label>
            <label className="mt-2 flex items-start gap-2 text-sm font-normal normal-case tracking-normal text-slate-600">
              <input type="checkbox" name="consent" value="yes" required className="mt-1 accent-slate-900" />
              <span>{CONSENT_TEXT} <a href="/legal#privacy" className="underline underline-offset-4">Privacy policy</a>.</span>
            </label>
            {state && !state.ok ? <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p> : null}
            <div className="mt-4 flex justify-center"><SendButton label="Submit" /></div>
          </form>
        ) : (
          <form
            key="dpdp"
            action={async (data) => {
              const result = await submitPrivacyRequest(null, data);
              setState(result.ok ? { ok: true } : result);
            }}
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Full name <span className="text-blue-700">*</span>
                <input name="name" required maxLength={120} autoComplete="name" className={input} />
              </label>
              <label className="block text-xs font-semibold tracking-[0.14em] text-slate-600">
                Email <span className="text-blue-700">*</span>
                <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={input} />
              </label>
            </div>
            <label className="mt-3 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              Mobile no. <span className="text-blue-700">*</span>
              <input name="phone" type="tel" required maxLength={20} autoComplete="tel" inputMode="tel" placeholder="+91" className={input} />
            </label>
            <label className="mt-3 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              What you are asking for
              <select name="kind" required defaultValue="access" className={input}>
                {RIGHTS.map((right) => (
                  <option key={right.id} value={right.id}>{right.label}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 block text-xs font-semibold tracking-[0.14em] text-slate-600">
              The details <span className="text-blue-700">*</span>
              <textarea name="detail" required minLength={4} maxLength={1000} rows={3} onChange={(e) => setCount(e.target.value.length)} placeholder="Which form or account this is about, and what you want done." className={`${input} resize-y`} />
              <span className="mt-1 block text-right text-xs font-normal tracking-normal text-slate-400">{count} / 1000</span>
            </label>
            {state && !state.ok ? <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p> : null}
            <div className="mt-4 flex justify-center"><SendButton label="Submit Request" /></div>
          </form>
        )}
      </div>
    </div>
  );
}
