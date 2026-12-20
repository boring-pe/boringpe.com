import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Boring ? · Boring PE",
  description: "Why Boring ?",
};

export default function WhyBoringPage() {
  return (
    <section className="px-6 pt-28 pb-20 lg:pt-32">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl text-white sm:text-5xl">Why Boring ?</h1>
      </div>
    </section>
  );
}
