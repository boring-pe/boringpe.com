import type { Metadata } from "next";
import { Mail } from "lucide-react";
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
    <section className="border-b border-slate-800 px-6">
      <div className="mx-auto grid max-w-6xl items-start gap-8 pt-24 pb-14 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:pt-28 lg:pb-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">Contact us</p>
          <h1 className="mt-3 text-4xl text-white sm:text-5xl">Let’s talk</h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            A question about Boring PE, Boring Marrow or Impact Marrow. Write, and it comes straight here.
          </p>
          <a href={`mailto:${c.contactEmail}`} className="mt-8 flex items-start gap-3 text-sm">
            <Mail className="mt-0.5 h-4 w-4 text-blue-500" aria-hidden />
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Email</span>
              <span className="text-white">{c.contactEmail}</span>
            </span>
          </a>
        </div>
        <ConnectForm subject={topic} />
      </div>
    </section>
  );
}
