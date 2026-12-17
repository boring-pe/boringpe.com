import Link from "next/link";
import { getSiteContent } from "@/lib/content";

// Wording is editable from the portal (Super Admin > Site content); changes show within a minute.
export const revalidate = 60;

export default async function Home() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="home">
      <section id="top" className="scroll-mt-24 px-6 pt-24 pb-10 lg:pt-28 lg:pb-12">
        <div className="mx-auto max-w-4xl text-center">
          <a
            href="#choices"
            className="group mb-5 inline-flex text-sm font-medium tracking-wide text-slate-400 transition duration-200 hover:-translate-y-0.5 hover:text-white focus-visible:-translate-y-0.5 focus-visible:text-white focus-visible:outline-none"
          >
            <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-blue-500 group-focus-visible:border-blue-500">
              {c.badge}
            </span>
          </a>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {c.headlineLead} <span className="text-blue-500">{c.headlineAccent}</span>
          </h1>
        </div>
      </section>

      <section id="choices" className="scroll-mt-28 px-6 pb-24">
        <div className="mx-auto flex max-w-xl flex-col justify-center gap-4 sm:flex-row">
          <Link href="/boring-marrow" className="inline-flex flex-1 items-center justify-center rounded-md bg-white px-8 py-4 text-center text-base font-semibold text-slate-950 hover:bg-slate-200">
            Boring Marrow
          </Link>
          <Link href="/impact-marrow" className="inline-flex flex-1 items-center justify-center rounded-md border border-slate-600 px-8 py-4 text-center text-base font-semibold text-white hover:border-slate-400">
            Impact Marrow
          </Link>
        </div>
      </section>
    </div>
  );
}
