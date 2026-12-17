import { getSiteContent } from "@/lib/content";
import { FrameworkIllustration } from "../_components/illustrations";
import { PageHero, Points, Rail } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Boring Marrow", "/boring-marrow", "stackBody");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="boring-marrow">
      <PageHero title="Boring Marrow" lead="We Power Business Stack" />
      <Rail title="Four parts" intro="They belong to Boring Marrow. They are not separate public pages.">
        <FrameworkIllustration className="mb-10 h-auto w-full max-w-xl" />
        <Points
          items={[
            { title: "Build", body: c.buildBody },
            { title: "Co-Build", body: c.coBuildBody },
            { title: "Own", body: c.ownBody },
            { title: "Enable", body: c.enableBody },
          ]}
        />
      </Rail>
    </div>
  );
}
