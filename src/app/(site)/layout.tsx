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
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
          <div className="flex shrink-0 items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-500" />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-white">BORING PE</span>
          </div>
          <p className="min-w-0 text-left text-sm leading-snug text-slate-500 md:flex-1">{c.footerTagline}</p>
          <p className="text-left text-xs text-slate-600 md:shrink-0 md:whitespace-nowrap md:text-right">© {new Date().getFullYear()} Boring Private Enterprise. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
