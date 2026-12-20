import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Legal · Boring PE",
  description: "Privacy, terms, cookies, grievance and the DPDP Act for boringpe.com and portal.boringpe.com.",
};

const PARTS = [
  { href: "#privacy", label: "Privacy" },
  { href: "#notice", label: "Notice" },
  { href: "#terms", label: "Terms" },
  { href: "#cookies", label: "Cookies" },
  { href: "#grievance", label: "Grievance" },
  { href: "#disclaimer", label: "Disclaimer" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-800 py-4">
      <h3 className="font-medium text-white">{title}</h3>
      <div className="mt-1.5 space-y-2 text-slate-400 leading-relaxed">{children}</div>
    </div>
  );
}

export default function LegalPage() {
  const connect = (
    <Link href="/connect" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">
      Connect with Us
    </Link>
  );
  return (
    <section className="px-6 pt-24 pb-20 lg:pt-28">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Legal</h1>
        <p className="mt-3 text-slate-400">Effective 20 December 2026. Boring Private Enterprise operates two places: the business site at boringpe.com, and the portal at portal.boringpe.com.</p>
        <nav aria-label="On this page" className="mt-6 border-b border-slate-800">
          <ul className="flex gap-1 overflow-x-auto py-2">
            {PARTS.map((part) => (
              <li key={part.href} className="shrink-0">
                <a href={part.href} className="block rounded-md px-3 py-2 text-sm font-medium text-slate-400 hover:text-white">
                  {part.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article id="privacy" className="scroll-mt-28 mt-10">
          <h2 className="text-2xl font-semibold text-white">Privacy Policy</h2>
          <p className="mt-2 text-slate-400">What is kept on boringpe.com and on portal.boringpe.com, why, and for how long. Boring PE is the Data Fiduciary under the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. You are the Data Principal.</p>
          <div className="mt-6">
            <Block title="Who this covers">
              <p>This policy covers both places. boringpe.com is the public site of the business. portal.boringpe.com is the portal, and only people Boring PE has allowed in may use it. The policy does not cover other sites we link to.</p>
            </Block>
            <Block title="What we collect">
              <p>On Connect with Us: your name, email, mobile number, an optional subject, and your message. On a DPDP request: your name, email, mobile number, what you are asking for, and the details.</p>
              <p>The portal at portal.boringpe.com keeps the email, name and role of people Boring PE has invited. A sign-in cookie is set for that session. KYC, where a person has agreed, keeps only what they share, and only the last four digits of an Aadhaar number.</p>
              <p>We do not run analytics or advertising tags. We do not ask for health, biometrics, caste, religion, or a full financial account number. Do not send those.</p>
            </Block>
            <Block title="Why">
              <p>To reply to you and keep a record of that reply. To run portal.boringpe.com for people who were invited. To keep both places secure. To meet a legal duty, including tax records where the law requires them. We do not sell personal data, and we do not use it to advertise. A new purpose needs a fresh notice.</p>
            </Block>
            <Block title="Consent">
              <p>A form is kept only after you tick a box that starts unticked. You can withdraw consent on {connect}, under DPDP Act Request. Withdrawal does not undo a reply already sent. We then stop the use and erase the record unless the law requires it to be kept.</p>
            </Block>
            <Block title="Who else sees it">
              <p>People at Boring PE who need it to reply or to run the portal. A host that serves boringpe.com and portal.boringpe.com, which may process data outside India, only where the Central Government has not restricted that transfer. Professional advisers under a duty of confidence. An authority, if the law requires it. We do not pass a message to another business unless you asked for that.</p>
            </Block>
            <Block title="How long">
              <p>A Connect record is erased when the conversation is finished and nothing else requires it to be kept, and in any case records older than 24 months are erased. A DPDP request is kept until it is answered and for as long as we must show that we answered it. Portal records last while the person is allowed in.</p>
            </Block>
            <Block title="Security and a breach">
              <p>boringpe.com and portal.boringpe.com are served over HTTPS. Access to records is limited to the people who need them. No system is perfectly secure. If a breach affects you, we will tell you what happened, what we have done, and what you can do, and we will inform the Data Protection Board of India where the Rules require it.</p>
            </Block>
            <Block title="Your rights">
              <p>You may ask to see what is held, correct it, erase it, withdraw consent, name someone to act for you if you die or cannot act, or raise a grievance. Use {connect} and choose DPDP Act Request. We reply to the email you gave, within 30 days. Give only what is true. A request is made about your own data.</p>
            </Block>
            <Block title="Children">
              <p>boringpe.com and portal.boringpe.com are for people aged 18 and over. We do not knowingly keep a child’s data. If you believe we have, use {connect} and we will delete it.</p>
            </Block>
            <Block title="Changes">
              <p>If this policy changes in a way that matters, the date at the top of this page changes. Where the law requires fresh consent, we will ask again.</p>
            </Block>
          </div>
        </article>

        <article id="notice" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-semibold text-white">Notice and consent</h2>
          <p className="mt-2 text-slate-400">The short notice on the form.</p>
          <div className="mt-6">
            <Block title="What the tick means">
              <p>By ticking the box you agree that Boring Private Enterprise may keep your name, email, mobile number, subject and message, only to reply and to keep a record of it. You can withdraw that, and you can ask to see, correct or erase it, on {connect}. The full notice is this Privacy Policy.</p>
            </Block>
          </div>
        </article>

        <article id="terms" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-semibold text-white">Terms and Conditions</h2>
          <p className="mt-2 text-slate-400">How boringpe.com and portal.boringpe.com may be used. These terms are an electronic record under the Information Technology Act, 2000.</p>
          <div className="mt-6">
            <Block title="Acceptance">
              <p>Using boringpe.com or portal.boringpe.com means you accept these terms and the Privacy Policy. If you do not, do not use either. You must be at least 18 and able to contract under the Indian Contract Act, 1872. If you write for a business, you confirm you may bind it.</p>
            </Block>
            <Block title="What Boring PE is">
              <p>Boring PE is a private enterprise. It builds, co-builds, enables, grows, invests in and acquires businesses and commercial projects, through Boring Marrow, and it carries non-profit activity through Impact Marrow. It is not a registered investment adviser, portfolio manager, alternative investment fund, bank, NBFC or broker. Nothing on the site is an offer to buy or sell a security, or an invitation to invest.</p>
            </Block>
            <Block title="Use">
              <p>Use the site lawfully. Do not send false information, malware, or anything you have no right to send. Do not scrape the site, overload it, or try to open an area you were not given. Do not share a portal sign-in. We may stop access if these terms are broken.</p>
            </Block>
            <Block title="The portal">
              <p>portal.boringpe.com is the portal of the business. Only people Boring PE has allowed in. You are responsible for activity under a sign-in we gave you. Tell us, through {connect}, if you think someone else is using it.</p>
            </Block>
            <Block title="No sale on this website">
              <p>boringpe.com does not take payment and does not sell a product. A refund policy does not apply on the public site. The portal is for the work of the business, not a shop. A paid engagement, if any, is agreed in writing before work starts, and that writing governs the fee.</p>
            </Block>
            <Block title="Our material">
              <p>The words, drawings, name and layout belong to Boring Private Enterprise. You may read them. You may not copy, republish, or use them to train an AI model without written permission.</p>
            </Block>
            <Block title="What you send">
              <p>You keep what you write to us. You allow us to use it only to reply and to keep that record.</p>
            </Block>
            <Block title="Not advice">
              <p>The site is general information. It is not legal, financial, tax or investment advice. A result is not promised. The site is provided as it is. We do not warrant that it will be uninterrupted or free of error.</p>
            </Block>
            <Block title="Liability">
              <p>To the extent the law allows, we are not liable for indirect or consequential loss, or for loss of profit, data or goodwill. Nothing in these terms excludes a liability that Indian law does not allow to be excluded.</p>
            </Block>
            <Block title="Law">
              <p>These terms are governed by the laws of India. A dispute is first raised in writing through {connect}. The rest of these terms still stand if one line cannot be enforced.</p>
            </Block>
          </div>
        </article>

        <article id="cookies" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-semibold text-white">Cookies</h2>
          <p className="mt-2 text-slate-400">What is stored on your device.</p>
          <div className="mt-6">
            <Block title="What we set">
              <p>boringpe.com does not set an analytics cookie or an advertising cookie. portal.boringpe.com sets a sign-in cookie so a person who was allowed in stays signed in. That cookie is strictly necessary for the portal. It is not used to advertise.</p>
            </Block>
            <Block title="Your choice">
              <p>Because we do not set a non-essential cookie, there is no banner. You can refuse cookies in your browser. The portal will then ask you to sign in again.</p>
            </Block>
          </div>
        </article>

        <article id="grievance" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-semibold text-white">Grievance</h2>
          <p className="mt-2 text-slate-400">How to complain, including under the DPDP Act and the Information Technology Act, 2000.</p>
          <div className="mt-6">
            <Block title="How">
              <p>Use {connect} and choose DPDP Act Request, then “Raise a grievance”. Give your name, the email you used, and what happened. Do not send a document you do not need us to hold.</p>
            </Block>
            <Block title="When">
              <p>A request to see, correct, erase, withdraw or nominate is answered within 30 days. A grievance is resolved within 90 days, which is the outer limit in the DPDP Rules. If that is not enough, you may complain to the Data Protection Board of India after using this process.</p>
            </Block>
          </div>
        </article>

        <article id="disclaimer" className="scroll-mt-28 mt-14 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-semibold text-white">Disclaimer</h2>
          <div className="mt-6">
            <Block title="General information">
              <p>boringpe.com is the public site of the business and is for general information. portal.boringpe.com is the private portal. Boring PE is not a registered investment adviser, fund, bank, NBFC or financial institution. Nothing on either place is investment, legal or tax advice, or an offer or solicitation. A mention of a business, a partner or a result is a description, not a promise. Take your own advice before you act. Links to other sites are not an endorsement.</p>
            </Block>
          </div>
        </article>
      </div>
    </section>
  );
}
