"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { RIGHTS } from "@/lib/privacy";
import { submitPrivacyRequest, type PrivacyState } from "./actions";

function Send() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="h-11 rounded-md bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60">
      {pending ? "Sending…" : "Send the request"}
    </button>
  );
}

export function PrivacyRequestForm() {
  const [state, action] = useActionState<PrivacyState | null, FormData>(submitPrivacyRequest, null);
  if (state?.ok) {
    return <p className="text-sm text-slate-300">Received. Boring PE will reply to that email.</p>;
  }
  return (
    <form action={action} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block text-sm">
        <span className="text-slate-300">Your name</span>
        <input name="name" required maxLength={120} autoComplete="name" className="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" />
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">Email you used with us</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" />
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">What you are asking for</span>
        <select name="kind" required defaultValue="access" className="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-white">
          {RIGHTS.map((right) => (
            <option key={right.id} value={right.id}>{right.label}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="text-slate-300">The details</span>
        <textarea name="detail" required minLength={4} maxLength={1000} rows={4} className="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" />
      </label>
      {state && !state.ok ? <p className="text-sm text-red-400">{state.error}</p> : null}
      <Send />
    </form>
  );
}
