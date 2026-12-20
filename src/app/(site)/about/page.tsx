import type { Metadata } from "next";
import { PageHero } from "../_components/page-shell";

export const metadata: Metadata = {
  title: "About Us · Boring PE",
  description: "We Power and Do Business",
};

export default function AboutPage() {
  return <PageHero title="We Power and Do Business" rule={false} center />;
}
