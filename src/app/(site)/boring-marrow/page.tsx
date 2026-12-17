import { FrameworkIllustration } from "../_components/illustrations";
import { PageHero } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Boring Marrow", "/boring-marrow", "stackBody");

export default function Page() {
  return (
    <div data-page="boring-marrow">
      <PageHero
        title="Boring Marrow"
        lead="We Do Business by Powering the Business Stack."
        art={<FrameworkIllustration className="h-auto w-full" />}
        rule={false}
      />
    </div>
  );
}