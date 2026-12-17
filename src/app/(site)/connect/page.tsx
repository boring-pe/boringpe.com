import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { ConnectForm } from "./form";

export const metadata: Metadata = {
  title: "Connect with Us | Boring PE",
  description: "Send a message to Boring PE.",
};

export default async function ConnectPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const c = await getSiteContent("boringpe");
  return (
    <section className="px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">
      <ConnectForm email={c.contactEmail} subject={topic} />
    </section>
  );
}
