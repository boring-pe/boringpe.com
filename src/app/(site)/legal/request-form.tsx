"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { RIGHTS } from "@/lib/privacy";
import { submitPrivacyRequest, type PrivacyState } from "./actions";

const field = "mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-3 text-base text-white focus:border-blue-500 focus:outline-none";

function Send() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="h-12 w-full rounded-md bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60 sm:w-auto">
      {pending ? "Sending…" : "Send the request"}
    </button>
  );
}

export function PrivacyRequestForm() {
  const [state, action] = useActionState<PrivacyState | null, FormData>(submitPrivacyRequest, null);
  if (state?.ok) {
    return <p className="rounded-md border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200" role="status">Received. Boring PE will reply to that email.</p>;
  }
  return (
    <form action={action} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block text-sm">
        <span className="text-slate-300">Your name</span>
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">Email you used with us</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={field} />
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">What you are asking for</span>
        <select name="kind" required defaultValue="access" className={field}>
          {RIGHTS.map((right) => (
            <option key={right.id} value={right.id}>{right.label}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">The details</span>
        <textarea name="detail" required minLength={4} maxLength={1000} rows={4} className={field} placeholder="Which form or account this is about, and what you want done." />
      </label>
      {state && !state.ok ? <p className="text-sm text-red-400" role="alert">{state.error}</p> : null}
      <Send />
    </form>
  );
}
