import Link from "next/link";
import { getSiteContent } from "@/lib/content";

// Wording is editable from the portal (Super Admin > Site content); changes show within a minute.
export const revalidate = 60;

export default async function Home() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="home">
      <section id="top" className="scroll-mt-24 pt-32 pb-16 md:pt-48 md:pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-400 text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            {c.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            {c.headlineLead} <span className="text-blue-500">{c.headlineAccent}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">{c.intro}</p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm font-semibold tracking-[0.18em] uppercase text-blue-400">Boring PE · a private enterprise</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Link href="/boring-marrow" className="group rounded-xl border border-slate-800 bg-slate-900 p-8 hover:border-slate-600">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">1 · Business</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Boring Marrow</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.stackBody}</p>
              <p className="mt-4 text-sm text-blue-400 group-hover:text-blue-300">Build, Co-Build, Own, Enable</p>
            </Link>
            <Link href="/impact-marrow" className="group rounded-xl border border-slate-800 bg-slate-900 p-8 hover:border-slate-600">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">2 · Social</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Impact Marrow</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.impactTagline}</p>
              <p className="mt-4 text-sm text-slate-400">{c.impactBody}</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
