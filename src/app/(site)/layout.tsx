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
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 shrink-0 text-blue-500" />
              <span className="text-lg font-bold tracking-tight text-white">BORING PE</span>
            </div>
            <p className="text-right text-xs leading-5 text-slate-600">© {new Date().getFullYear()} Boring Private Enterprise. All Rights Reserved.</p>
          </div>
          <p className="max-w-4xl text-left text-sm leading-relaxed text-slate-500">{c.footerTagline}</p>
        </div>
      </footer>
    </div>
  );
}
