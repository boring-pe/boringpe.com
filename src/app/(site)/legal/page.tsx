import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { NOTICE_VERSION } from "@/lib/privacy";
import { PrivacyRequestForm } from "./request-form";

export const metadata: Metadata = {
  title: "Legal | Boring PE",
  description: "Terms and Conditions, Privacy Policy, and the DPDP Act for boringpe.com.",
};

export const revalidate = 60;

const PARTS = [
  { href: "#terms", label: "Terms and Conditions" },
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#dpdp", label: "DPDP Act" },
];

export default async function LegalPage() {
  const c = await getSiteContent("boringpe");
  const mail = (
    <a href={`mailto:${c.contactEmail}`} className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
      {c.contactEmail}
    </a>
  );
  return (
    <section className="px-6 pt-24 pb-20 lg:pt-28">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Legal</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
          Three parts: how the site may be used, how personal data is handled, and what India's Digital Personal Data Protection Act, 2023 requires of Boring PE. Notice version {NOTICE_VERSION}.
        </p>
        <nav aria-label="On this page" className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {PARTS.map((part) => (
            <a key={part.href} href={part.href} className="rounded-md border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white">
              {part.label}
            </a>
          ))}
        </nav>

        <article id="terms" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">1</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Terms and Conditions</h2>
          <div className="mt-6 space-y-4 text-slate-400 leading-relaxed">
            <p>These terms cover boringpe.com and the Boring Portal. Using either means you accept them. If you do not accept them, do not use the site.</p>
            <p>The site describes Boring PE. Nothing on it is an offer to invest, buy, sell, or partner, and nothing on it is investment, legal, or tax advice. A conversation starts only when Boring PE agrees to it in writing.</p>
            <p>The words, drawings, and layout belong to Boring Private Enterprise. They may not be copied, republished, or used to train an AI model without written permission.</p>
            <p>The portal is only for people Boring PE has allowed in. Do not share a sign-in, try to enter an area you were not given, or send personal data you have no right to send.</p>
            <p>The site is provided as it is. Boring PE does not promise that it will be available without interruption. These terms are governed by the laws of India. Write to {mail} about them.</p>
          </div>
        </article>

        <article id="privacy" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">2</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Privacy Policy</h2>
          <div className="mt-6 space-y-4 text-slate-400 leading-relaxed">
            <p>Boring PE is the organisation that decides why and how personal data on this site and in the portal is used. Write to {mail}. That address is also the contact for a privacy question.</p>
            <p>Connect with Us keeps your name, organisation, email, phone, topic, note, and the time you chose, only so Boring PE can reply and keep a record of that conversation. A tick for WhatsApp means that number may be used for the same conversation. The portal keeps the email, name, and role of people Boring PE has invited, so they can sign in and do their work. KYC keeps only what a person agrees to share, and only the last four digits of an Aadhaar number.</p>
            <p>This data is not sold and it is not used to advertise. The site is not for anyone under 18, and a child's data should not be sent. The portal uses a sign-in cookie so a session stays open. There is no advertising cookie. The site and portal are hosted by the application provider, which may process data outside India.</p>
            <p>A public form is kept only after you tick the box. Connect records are erased when the conversation is finished and nothing else requires them to be kept, or sooner if you ask and the law allows it. How to use your rights is in the DPDP Act section below.</p>
          </div>
        </article>

        <article id="dpdp" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">3</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">DPDP Act</h2>
          <div className="mt-6 space-y-4 text-slate-400 leading-relaxed">
            <p>The Digital Personal Data Protection Act, 2023 is the Indian law for personal data collected online. Under that Act, Boring PE is the Data Fiduciary. You are the Data Principal.</p>
            <p>Consent on this site is asked for a stated purpose, in plain words, before the form is kept. You can withdraw it. Withdrawal does not undo a reply already sent. A portal seat exists because Boring PE invited you to do the work; closing the seat is done from inside the portal after the request is checked.</p>
            <p>You can ask to see what is held, correct it, erase it, withdraw consent, name someone to act for you, or raise a grievance. Boring PE will reply to the same email, as soon as it can and within 30 days. If you are not satisfied with that reply, you may complain to the Data Protection Board of India.</p>
          </div>
          <h3 className="mt-8 text-lg font-semibold text-white">Make a request</h3>
          <div className="mt-4">
            <PrivacyRequestForm />
          </div>
        </article>
      </div>
    </section>
  );
}
