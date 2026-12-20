import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us · Boring PE",
  description: "We Power and Do Business",
};

export default function AboutPage() {
  return (
    <section className="px-6 pt-28 pb-20 lg:pt-32">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl text-white sm:text-5xl">We Power and Do Business</h1>
      </div>
    </section>
  );
}
