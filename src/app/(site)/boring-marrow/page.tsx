import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { AdvisoryIllustration } from "../_components/illustrations";
import { PageHero, SeeAlso } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";
import { seeAlso } from "../_components/see-also";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Boring Marrow", "/boring-marrow", "stackBody");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  const parts = [
    { href: "/build", name: "Build", body: c.buildBody },
    { href: "/co-build", name: "Co-Build", body: c.coBuildBody },
    { href: "/own", name: "Own", body: c.ownBody },
    { href: "/enable", name: "Enable", body: c.enableBody },
  ];
  return (
    <div data-page="boring-marrow">
      <PageHero art={<AdvisoryIllustration className="w-full h-auto" />} title="Boring Marrow" lead={c.stackBody} />
      <section className="px-6 border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid gap-6 py-14 md:py-20 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-2xl md:text-3xl text-white">Four parts</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {parts.map((part) => (
              <Link key={part.href} href={part.href} className="rounded-xl border border-slate-800 p-6 hover:border-slate-600">
                <h3 className="text-lg font-semibold text-white">{part.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{part.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SeeAlso here="boring-marrow" items={seeAlso(c, "/boring-marrow")} />
    </div>
  );
}
