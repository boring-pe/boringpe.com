import { getSiteContent } from "@/lib/content";
import { PageHero } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";

// The opening line is editable from the portal (Super Admin > Site content).
export const revalidate = 60;
export const generateMetadata = () => pageMeta("Impact Marrow", "/impact-marrow", "impactTagline");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="impact-marrow">
      <PageHero title="Impact Marrow" lead={c.impactTagline} />
    </div>
  );
}
