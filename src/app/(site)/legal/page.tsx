import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { LegalNav } from "./legal-nav";
import { PrivacyRequestForm } from "./request-form";

export const metadata: Metadata = {
  title: "Legal | Boring PE",
  description: "Terms and Conditions, Privacy Policy, and the DPDP Act for boringpe.com.",
};

export const revalidate = 60;

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-800 py-4">
      <h3 className="text-white font-medium">{title}</h3>
      <p className="mt-1.5 text-slate-400 leading-relaxed">{children}</p>
    </div>
  );
}

export default async function LegalPage() {
  const c = await getSiteContent("boringpe");
  const mail = (
    <a href={`mailto:${c.contactEmail}`} className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
      {c.contactEmail}
    </a>
  );
  return (
    <section className="px-6 pt-24 pb-20 lg:pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="min-w-0">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Legal</h1>
          <LegalNav />

          <article id="terms" className="scroll-mt-36 mt-10">
            <h2 className="text-2xl font-semibold text-white">Terms and Conditions</h2>
            <p className="mt-2 text-slate-400">How boringpe.com and the Boring Portal may be used.</p>
            <div className="mt-6">
              <Point title="Acceptance">These terms cover the site and the portal. Using either means you accept them. If you do not, do not use the site.</Point>
              <Point title="Not an offer">The site describes Boring PE. Nothing on it is an offer to invest, buy, sell, or partner, and nothing on it is investment, legal, or tax advice. A conversation starts only when Boring PE agrees to it in writing.</Point>
              <Point title="Our material">The words, drawings, and layout belong to Boring Private Enterprise. They may not be copied, republished, or used to train an AI model without written permission.</Point>
              <Point title="The portal">Only people Boring PE has allowed in. Do not share a sign-in, open an area you were not given, or send personal data you have no right to send.</Point>
              <Point title="Law">The site is provided as it is. These terms are governed by the laws of India. Write to {mail}.</Point>
            </div>
          </article>

          <article id="privacy" className="scroll-mt-36 mt-14 border-t border-slate-800 pt-10">
            <h2 className="text-2xl font-semibold text-white">Privacy Policy</h2>
            <p className="mt-2 text-slate-400">What is kept, why, and for how long.</p>
            <div className="mt-6">
              <Point title="Who decides">Boring PE decides why and how personal data on this site and in the portal is used. Write to {mail}.</Point>
              <Point title="Connect with Us">Name, organisation, email, phone, topic, note, and the time you chose, only so Boring PE can reply and keep a record. A tick for WhatsApp means that number may be used for the same conversation.</Point>
              <Point title="Portal and KYC">The portal keeps the email, name, and role of people Boring PE has invited. KYC keeps only what a person agrees to share, and only the last four digits of an Aadhaar number.</Point>
              <Point title="What we do not do">The data is not sold and it is not used to advertise. The site is not for anyone under 18. There is a sign-in cookie and no advertising cookie. Hosting may process data outside India.</Point>
              <Point title="How long">A public form is kept only after you tick the box. Connect records are erased when the conversation is finished and nothing else requires them to be kept, or sooner if you ask and the law allows it.</Point>
            </div>
          </article>

          <article id="dpdp" className="scroll-mt-36 mt-14 border-t border-slate-800 pt-10">
            <h2 className="text-2xl font-semibold text-white">DPDP Act</h2>
            <p className="mt-2 text-slate-400">Your rights under the Digital Personal Data Protection Act, 2023, and how to use them.</p>
            <div className="mt-6">
              <Point title="The roles">Boring PE is the Data Fiduciary. You are the Data Principal.</Point>
              <Point title="Consent">It is asked for a stated purpose, in plain words, before a form is kept. You can withdraw it. Withdrawal does not undo a reply already sent.</Point>
              <Point title="A reply">Ask to see what is held, correct it, erase it, withdraw consent, name someone to act for you, or raise a grievance. Boring PE replies to the same email within 30 days.</Point>
              <Point title="If that is not enough">You may complain to the Data Protection Board of India. Use the form beside this page.</Point>
            </div>
          </article>
        </div>

        <aside className="lg:sticky lg:top-28">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-white">Make a request</h2>
            <p className="mt-1 text-sm text-slate-400">Use the email you gave Boring PE. A reply goes to that address.</p>
            <div className="mt-5">
              <PrivacyRequestForm />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
