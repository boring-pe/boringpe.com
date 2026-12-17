import type { Metadata } from "next";
import { ConnectForm } from "./form";

export const metadata: Metadata = {
  title: "Connect with Us | Boring PE",
  description: "Send a message to Boring PE.",
};

export default async function ConnectPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return (
    <section className="px-6 pt-24 pb-14 lg:pt-28">
      <ConnectForm subject={topic} />
    </section>
  );
}
