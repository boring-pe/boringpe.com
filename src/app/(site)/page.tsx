import { getSiteContent } from '@/lib/content';

// Wording is editable from the portal (Super Admin > Site content); changes show within a minute.
export const revalidate = 60;

export default async function Home() {
  const c = await getSiteContent('boringpe');
  return (
    <div data-page="home">
      <section id="top" className="scroll-mt-24 pt-32 pb-24 md:pt-48 md:pb-36 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-400 text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            {c.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            {c.headlineLead} <span className="text-blue-500">{c.headlineAccent}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {c.intro}
          </p>
        </div>
      </section>
    </div>
  );
}
