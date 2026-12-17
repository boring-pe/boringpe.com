import { getSiteContent } from "@/lib/content";
import { AdvisoryIllustration } from "../_components/illustrations";
import { ContactBand, PageHero, Points, Rail, SeeAlso, Steps } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";
import { seeAlso } from "../_components/see-also";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Enable", "/enable", "enableBody");

const TALK = "/connect?topic=Boring%20Marrow";

const PRACTICES = [
  { title: "Consulting", body: "A defined piece of work on one problem, with a written outcome." },
  { title: "Advisory", body: "Counsel for the people who run a for-profit business or a non-profit." },
  { title: "Enablement", body: "Finance, people, systems and ways of working, so the organisation is not held in one person's head." },
  { title: "GTM", body: "Go-to-market: who the offer is for, how it reaches them, and how that is measured." },
  { title: "Access to Market", body: "A route into a market, including the finance and technology needed to enter and stay." },
  { title: "Finance", body: "Accounts, cash, controls and numbers a board can use." },
  { title: "Technology", body: "The systems the work actually runs on." },
  { title: "Capacity Building", body: "Practice and training so the team can carry the work after the engagement ends." },
  { title: "Business Diagnostic", body: "A clear read of what is working, what is not, and what to do first." },
  { title: "Mentoring", body: "Regular sessions for a founder or a leader, with notes between them." },
];

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="enable">
      <PageHero art={<AdvisoryIllustration className="w-full h-auto" />} title="Enable" lead={c.enableBody} />
      <Rail title="Who it helps" intro="Part of Boring Marrow, for two kinds of organisation.">
        <Points
          items={[
            { title: "For profit", body: "Businesses that need to be profitable, able to scale, and able to run without depending on one person." },
            { title: "Non-profit", body: "Organisations that need the same operating discipline. This is paid work. It is not Impact Marrow, which is the social side of Boring PE." },
          ]}
        />
      </Rail>
      <Rail id="advisory" title="The practice" intro="What Enable is hired to do.">
        <Points items={PRACTICES} />
        <p className="mt-8 text-sm text-slate-400">Fees are agreed in writing before work starts, and depend on the scope.</p>
      </Rail>
      <Rail title="How an engagement starts">
        <Steps
          items={[
            { title: "Request a conversation", body: "Pick a time and say whether you are a for-profit or a non-profit, and which part of the practice you need." },
            { title: "A short introductory call", body: "We check the fit and name the work: consulting, advisory, a diagnostic, or a longer enablement." },
            { title: "Agree the scope", body: "Scope, timing and fee are written down before any work starts." },
            { title: "Do the work", body: "Sessions, notes and the operating changes that were agreed." },
          ]}
        />
      </Rail>
      <ContactBand
        title="Talk about Enable"
        body="A first conversation, for a for-profit business or a non-profit."
        label="Request a conversation"
        email={c.contactEmail}
        href={TALK}
      />
      <SeeAlso here="enable" items={seeAlso(c, "/enable")} />
    </div>
  );
}
