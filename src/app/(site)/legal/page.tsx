import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Legal | Boring PE",
  description: "Privacy and terms for boringpe.com.",
};

export const revalidate = 60;

export default async function LegalPage() {
  const c = await getSiteContent("boringpe");
  return (
    <section className="px-6 pt-28 pb-20">
      <div className="mx-auto w-full max-w-2xl space-y-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Legal</h1>
          <p className="mt-4 text-slate-400 leading-relaxed">Privacy and terms for boringpe.com, in one place.</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Privacy</h2>
          <p className="mt-3 text-slate-400 leading-relaxed">
            The public site does not ask you to create an account. If you use Connect with Us, Boring PE keeps the name, organisation, email, phone, topic, note and time you send, so it can reply. That information is not sold. Write to{" "}
            <a href={`mailto:${c.contactEmail}`} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">{c.contactEmail}</a>{" "}
            to ask what is held about you.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Terms</h2>
          <p className="mt-3 text-slate-400 leading-relaxed">
            The site describes Boring PE. It is not an offer to invest, buy or sell a business. Content may not be copied, republished or used to train AI models without permission. The portal is only for people Boring PE has allowed in.
          </p>
        </div>
      </div>
    </section>
  );
}
