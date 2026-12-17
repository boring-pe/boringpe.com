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
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex shrink-0 items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-500" />
            <span className="text-lg font-bold text-white">BORING PE</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-500 sm:flex-1 sm:text-left">{c.footerTagline}</p>
          <p className="shrink-0 text-xs text-slate-600">© {new Date().getFullYear()} Boring Private Enterprise. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
