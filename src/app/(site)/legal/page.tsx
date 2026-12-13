import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { NOTICE_VERSION } from "@/lib/privacy";
import { PrivacyRequestForm } from "./request-form";

export const metadata: Metadata = {
  title: "Legal | Boring PE",
  description: "Privacy notice, your rights, and terms for boringpe.com.",
};

export const revalidate = 60;

export default async function LegalPage() {
  const c = await getSiteContent("boringpe");
  return (
    <section className="px-6 pt-28 pb-20">
      <div className="mx-auto w-full max-w-2xl space-y-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Legal</h1>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Privacy notice for boringpe.com and the Boring Portal, under India's Digital Personal Data Protection Act, 2023. Notice version {NOTICE_VERSION}.
          </p>
        </div>

        <div className="space-y-3 text-slate-400 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">Who holds the data</h2>
          <p>Boring PE is the data fiduciary for personal data collected on this site and in the portal. Write to <a href={`mailto:${c.contactEmail}`} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">{c.contactEmail}</a>. That address is also the grievance contact.</p>
        </div>

        <div className="space-y-3 text-slate-400 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">What is collected, and why</h2>
          <p>Connect with Us keeps your name, organisation, email, phone, topic, note and the time you chose, and only so Boring PE can reply and keep a record of that conversation. A tick for WhatsApp means that number may be used for the same conversation. The portal keeps the email, name and role of people Boring PE has invited, so they can sign in and do their work. KYC keeps only what a person consents to share, and only the last four digits of an Aadhaar number.</p>
          <p>This data is not sold. It is not used to advertise. The site is not for anyone under 18, and children's data should not be sent.</p>
          <p>The portal uses a sign-in cookie so a session stays open. There is no advertising cookie. The site and portal are hosted by the application provider, which may process data outside India.</p>
        </div>

        <div className="space-y-3 text-slate-400 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">Consent, and taking it back</h2>
          <p>A public form is kept only after you tick the box. You can withdraw that consent with the form below. Withdrawal does not undo a reply already sent. A portal seat is there because Boring PE invited you to do the work; closing the seat is done from inside the portal after the request is checked.</p>
          <p>Connect records are erased when the conversation is finished and nothing else requires them to be kept, or sooner if you ask and the law allows it.</p>
        </div>

        <div className="space-y-3 text-slate-400 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">Your rights</h2>
          <p>You can ask to see what is held, correct it, erase it, withdraw consent, name someone to act for you, or raise a grievance. Use the form. Boring PE will reply to the same email, as soon as it can and within 30 days.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Make a request</h2>
          <div className="mt-4">
            <PrivacyRequestForm />
          </div>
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
