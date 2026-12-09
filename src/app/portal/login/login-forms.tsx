"use client";

import { useActionState, useState } from "react";
import { KeyRound, Lock, MessageSquare } from "lucide-react";
import { emailSignIn, oauthSignIn, passwordSignIn, type FormState } from "./actions";

const field =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600";

function looksEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Two steps, like a unified login: who you are, then a password or a one-time link. */
export function UnifiedLogin({ google, linkedin, emailEnabled }: { google: boolean; linkedin: boolean; emailEnabled: boolean }) {
  const [step, setStep] = useState<"who" | "password" | "otp">("who");
  const [who, setWho] = useState("");
  const [hint, setHint] = useState<string | null>(null);
  const [pwState, pwAction, pwPending] = useActionState<FormState, FormData>(passwordSignIn, null);
  const [otpState, otpAction, otpPending] = useActionState<FormState, FormData>(emailSignIn, null);
  const email = who.trim();

  function choosePassword() {
    if (!looksEmail(email)) {
      setHint("Password sign-in uses the email on the account.");
      return;
    }
    setHint(null);
    setStep("password");
  }

  function chooseOtp() {
    if (!looksEmail(email)) {
      setHint("A code by text is not available yet. Use the email on the account.");
      return;
    }
    if (!emailEnabled) {
      setHint("A one-time link is not switched on. Use your password.");
      return;
    }
    setHint(null);
    setStep("otp");
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="text-center text-4xl font-bold tracking-tight text-slate-900">
        Boring <span className="text-blue-600">Portal</span>
      </h1>
      <p className="mt-2 text-center text-slate-500">Boring Unified Login System</p>

      <div className="mt-8 rounded-2xl border-2 border-blue-600 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <div className="font-semibold text-slate-900">Sign in</div>
            <div className="text-sm text-slate-500">
              {step === "who" ? "Step 1 of 2: who are you?" : step === "password" ? "Step 2 of 2: your password" : "Step 2 of 2: one-time link"}
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2" aria-hidden>
          <span className="h-1 rounded-full bg-blue-600" />
          <span className={`h-1 rounded-full ${step === "who" ? "bg-slate-200" : "bg-blue-600"}`} />
        </div>

        {step === "who" ? (
          <div className="mt-6">
            <label className="block text-sm text-slate-700">
              Email or mobile number <span className="text-red-600">*</span>
              <input
                name="email"
                value={who}
                onChange={(e) => setWho(e.target.value)}
                required
                autoComplete="username"
                inputMode="email"
                maxLength={254}
                placeholder="you@example.org or 98765 43210"
                className={field}
              />
            </label>
            {hint ? <p role="alert" className="mt-3 text-xs text-red-600">{hint}</p> : null}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button type="button" onClick={choosePassword} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                <Lock className="h-4 w-4" /> Password
              </button>
              <button type="button" onClick={chooseOtp} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                <MessageSquare className="h-4 w-4" /> OTP
              </button>
            </div>

            {google || linkedin ? (
              <>
                <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                  <span className="h-px flex-1 bg-slate-200" />
                  or
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
                {google ? <Social provider="google" label="Sign in with Google" google /> : null}
                {linkedin ? <Social provider="linkedin" label="Sign in with LinkedIn" /> : null}
              </>
            ) : null}
          </div>
        ) : null}

        {step === "password" ? (
          <form action={pwAction} className="mt-6 space-y-4">
            <input type="hidden" name="email" value={email} />
            <p className="text-sm text-slate-500">{email}</p>
            <label className="block text-sm text-slate-700">
              Password
              <input name="password" type="password" required autoComplete="current-password" maxLength={200} className={field} />
            </label>
            {pwState?.message ? <p role="alert" className="text-xs text-red-600">{pwState.message}</p> : null}
            <button type="submit" disabled={pwPending} className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
              {pwPending ? "Signing in" : "Sign in"}
            </button>
            <button type="button" onClick={() => setStep("who")} className="w-full text-sm text-slate-500 hover:text-slate-800">Back</button>
          </form>
        ) : null}

        {step === "otp" ? (
          <form action={otpAction} className="mt-6 space-y-4">
            <input type="hidden" name="email" value={email} />
            <p className="text-sm text-slate-600">A one-time sign-in link goes to {email}. It works once.</p>
            {otpState?.message ? <p role="alert" className="text-xs text-red-600">{otpState.message}</p> : null}
            <button type="submit" disabled={otpPending} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
              <MessageSquare className="h-4 w-4" /> {otpPending ? "Sending" : "Send OTP link"}
            </button>
            <button type="button" onClick={() => setStep("who")} className="w-full text-sm text-slate-500 hover:text-slate-800">Back</button>
          </form>
        ) : null}
      </div>
    </div>
  );
}

function Social({ provider, label, google }: { provider: "google" | "linkedin"; label: string; google?: boolean }) {
  return (
    <form action={oauthSignIn} className={provider === "linkedin" ? "mt-3" : ""}>
      <input type="hidden" name="provider" value={provider} />
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
        {google ? <GoogleMark /> : null}
        {label}
      </button>
    </form>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden viewBox="0 0 18 18" className="h-4 w-4">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.9 10.7A5.4 5.4 0 0 1 3.6 9c0-.6.1-1.2.3-1.7V5H.9A9 9 0 0 0 0 9c0 1.4.3 2.8.9 4l3-2.3z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3L15.1 2A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6z" />
    </svg>
  );
}
