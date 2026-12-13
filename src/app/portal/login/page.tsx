import { IDLE_MINUTES } from "@/lib/security-calc";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/dal";
import { providerFlags } from "@/lib/providers";
import { UnifiedLogin } from "./login-forms";

export const metadata: Metadata = {
  title: "Sign in — Boring Portal",
  robots: { index: false, follow: false },
};

const ERRORS: Record<string, string> = {
  AccessDenied: "That account has not been invited, or it is switched off. Ask an admin for access.",
  OAuthAccountNotLinked: "Use the sign-in method you were invited with.",
  Verification: "That link has expired or was already used. Request a new one.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; sent?: string; changed?: string; idle?: string }>;
}) {
  if (await getCurrentUser()) redirect("/portal");

  const { error, sent, changed, idle } = await searchParams;
  const flags = providerFlags();
  const problem = error ? (ERRORS[error] ?? "Sign-in failed. Try again.") : null;

  return (
    <main
      className="flex min-h-screen items-center justify-center px-6 py-16"
      style={{ backgroundColor: "#f6f7f4", backgroundImage: "radial-gradient(#e5e7eb 1px, transparent 1px)", backgroundSize: "18px 18px" }}
    >
      <div className="w-full max-w-md">
        {problem ? <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{problem}</p> : null}
        {idle ? (
          <p role="status" className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800">
            You were signed out after {IDLE_MINUTES} minutes without activity, to keep the portal safe on an unattended screen.
          </p>
        ) : null}
        {changed ? <p className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800">Password changed. Sign in again with the new one.</p> : null}
        {sent ? <p className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800">If that address is invited, a sign-in link is on its way.</p> : null}

        <UnifiedLogin google={flags.google} linkedin={flags.linkedin} emailEnabled={flags.email} />
        <p className="mt-6 text-center text-sm text-slate-500">
          Signing in uses your email only to open your seat.{" "}
          <a href="https://boringpe.com/legal" className="underline underline-offset-4 hover:text-slate-800">Privacy notice</a>
          {" · "}
          <Link href="/portal/install" className="underline underline-offset-4 hover:text-slate-800">Install the app</Link>
        </p>
      </div>
    </main>
  );
}
