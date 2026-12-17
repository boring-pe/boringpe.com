import { getSiteContent } from "@/lib/content";
import { ImpactIllustration } from "../_components/illustrations";
import { PageHero, Points, Rail, SeeAlso } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";
import { seeAlso } from "../_components/see-also";

// The opening line is editable from the portal (Super Admin > Site content).
export const revalidate = 60;
export const generateMetadata = () => pageMeta("Impact Marrow", "/impact-marrow", "impactTagline");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="impact-marrow">
      <PageHero art={<ImpactIllustration className="w-full h-auto" />} title="Impact Marrow" lead={c.impactTagline} body={c.impactBody} />
      <Rail title="How it is set up" intro="The social side of Boring PE, not part of the business.">
        <Points
          items={[
            { title: "Its own fund", body: "Impact Marrow is funded through its own fund, held apart from Boring Marrow." },
            { title: "Funded by Boring PE", body: "Boring PE contributes through Impact Marrow's own fund." },
            { title: "Not the business", body: "Impact Marrow is not Boring Marrow, and it is not Build, Co-Build, Own or Enable. It is not run for profit." },
            { title: "Social and economic", body: "Its work aims at lasting social and economic value in the communities it serves." },
          ]}
        />
      </Rail>
      <SeeAlso here="impact-marrow" items={seeAlso(c, "/impact-marrow")} />
    </div>
  );
}
