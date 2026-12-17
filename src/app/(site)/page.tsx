import Link from "next/link";
import { getSiteContent } from "@/lib/content";

// Wording is editable from the portal (Super Admin > Site content); changes show within a minute.
export const revalidate = 60;

export default async function Home() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="home">
      <section id="top" className="scroll-mt-24 px-6 pt-32 pb-12 md:pt-48 md:pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-sm font-medium tracking-wide text-slate-400">{c.badge}</p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
            {c.headlineLead} <span className="text-blue-500">{c.headlineAccent}</span>
          </h1>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            <Link href="/boring-marrow" className="group rounded-xl border border-slate-800 bg-slate-900 p-8 hover:border-slate-600">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">1 · Business</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Boring Marrow</h2>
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
