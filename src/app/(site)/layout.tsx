import Link from "next/link";
import { Building2 } from "lucide-react";
import { getSiteContent } from "@/lib/content";
import { SiteNav } from "./_components/site-nav";

/** The frame every public page shares: the menu at the top and the footer at the bottom. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const c = await getSiteContent("boringpe");
  return (
    <div className="site min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-900 selection:text-white flex flex-col">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-6">
        <div className="mx-auto flex max-w-7xl items-center gap-6">
          <div className="flex shrink-0 items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-500" />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-white">BORING PE</span>
          </div>
          <p className="min-w-0 flex-1 text-left text-sm leading-snug text-slate-500">{c.footerTagline}</p>
          <p className="shrink-0 whitespace-nowrap text-right text-xs text-slate-600">
            © {new Date().getFullYear()} Boring Private Enterprise. All Rights Reserved.{" "}
            <Link href="/legal" className="text-slate-400 underline-offset-4 hover:text-white hover:underline">Legal</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
