import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Career | Boring PE",
  description: "Work with Boring PE on Build, Co-Build, Own, Boring Marrow or Impact Marrow.",
};

export const revalidate = 60;

export default function CareerPage() {
  return (
    <section className="px-6 pt-28 pb-20">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-white">Career</h1>
        <p className="mt-4 text-slate-400 leading-relaxed">
          Boring PE hires people who want to build, co-build, own, enable and grow businesses. Roles sit with Boring PE, Boring Marrow or Impact Marrow.
        </p>
        <p className="mt-4 text-slate-400 leading-relaxed">
          Open roles are not listed here yet. Use <Link href="/connect" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">Connect with Us</Link> and say what you do and where you would fit.
        </p>
      </div>
    </section>
  );
}
