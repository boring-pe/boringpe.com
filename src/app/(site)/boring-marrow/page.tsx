import { getSiteContent } from "@/lib/content";
import { FrameworkIllustration } from "../_components/illustrations";
import { PageHero, Points } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Boring Marrow", "/boring-marrow", "stackBody");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="boring-marrow">
      <PageHero title="Boring Marrow" lead="We Power and Do Business" />
      <section className="border-b border-slate-800 px-6">
        <div className="mx-auto max-w-6xl py-14 md:py-20">
          <FrameworkIllustration className="mb-10 h-auto w-full max-w-xl" />
          <Points
            items={[
              { title: "Build", body: c.buildBody },
              { title: "Co-Build", body: c.coBuildBody },
              { title: "Own", body: c.ownBody },
              { title: "Enable", body: c.enableBody },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
