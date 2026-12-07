import type { Metadata } from "next";
import Link from "next/link";
import { InstallButton } from "./install-button";

export const metadata: Metadata = {
  title: "Install Boring Portal",
  robots: { index: false, follow: false },
};

export default function InstallPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-slate-50">
      <div className="w-full max-w-sm">
        <img src="/portal-icon-192.png?v=2" alt="" width={72} height={72} className="mb-6 h-[72px] w-[72px] rounded-2xl" />
        <h1 className="text-2xl font-bold text-white">Install Boring Portal</h1>
        <p className="mt-2 text-sm text-slate-400">It uses the same sign-in. Nothing else to download.</p>
        <div className="mt-8">
          <InstallButton />
        </div>
        <p className="mt-8 text-sm text-slate-500">
          <Link href="/portal/login" className="text-slate-300 underline underline-offset-4 hover:text-white">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}
