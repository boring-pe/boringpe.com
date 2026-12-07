import { getSiteContent } from "@/lib/content";
import { AdvisoryIllustration } from "../_components/illustrations";
import { ContactBand, PageHero, Points, Rail, SeeAlso, Steps } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";
import { seeAlso } from "../_components/see-also";

// The opening line is editable from the portal (Super Admin > Site content).
export const revalidate = 60;
export const generateMetadata = () => pageMeta("Boring Marrow", "/boring-marrow", "stackBody");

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
  const [c, r] = await Promise.all([getSiteContent("boringpe"), getSiteContent("rahulmane")]);
  const bio = (r.bio ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <div data-page="boring-marrow">
      <PageHero art={<AdvisoryIllustration className="w-full h-auto" />} title="Boring Marrow" lead={c.stackBody} />

      <Rail title="Who it helps" intro="The same Enable practice, for two kinds of organisation.">
        <Points
          items={[
            { title: "For profit", body: "Businesses that need to be profitable, able to scale, and able to run without depending on one person." },
            { title: "Non-profit", body: "Organisations that need the same operating discipline. This is paid work for them. It is not Impact Marrow, which is Boring PE's own social initiative." },
          ]}
        />
      </Rail>

      <Rail id="advisory" title="The practice" intro="What Boring Marrow is hired to do.">
        <Points items={PRACTICES} />
        <p className="mt-8 text-sm text-slate-400">Fees are agreed in writing before work starts, and depend on the scope.</p>
      </Rail>

      <Rail title="Inside Boring PE" intro="Enable is not a fourth activity mixed into the other three.">
        <Points
          items={[
            { title: "Manages", body: "Boring Marrow sets how Build, Co-Build and Own are run: the standards, the reviews and the decisions that sit above each activity." },
            { title: "Operates", body: "It also does the operating work those activities need: finance, people, systems and the day-to-day that keeps them moving." },
            { title: "Kept separate", body: "Build, Co-Build and Own stay three activities of Boring PE. Boring Marrow does not merge them, and it does not replace them." },
          ]}
        />
      </Rail>

      <Rail title={r.name || "Rahul Mane"} intro="Boring Marrow is led by Rahul Mane.">
        <div className="space-y-4 max-w-2xl text-slate-300 leading-relaxed" data-about-rahul>
          {bio.map((p, k) => <p key={k}>{p}</p>)}
          <p>
            <a href="https://rahulmane.com" className="text-blue-400 hover:text-blue-300 underline underline-offset-4">More at rahulmane.com</a>
          </p>
        </div>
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
        <div className="mt-10 rounded-lg border border-slate-800 p-6 text-sm text-slate-400 leading-relaxed" data-advisory-terms>
          <h3 className="text-white font-medium mb-2">Good to know</h3>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>What you share stays confidential.</li>
            <li>The work is strategy and operations. It is not investment advice on securities, and it does not replace a lawyer's or a chartered accountant's formal opinion.</li>
            <li>An engagement is not an investment. If a Co-Build or an ownership discussion ever makes sense, it is raised separately and only goes ahead with your agreement.</li>
          </ul>
        </div>
      </Rail>

      <ContactBand
        title="Talk to Boring Marrow"
        body="A first conversation about Enable: for a for-profit business or a non-profit."
        label="Request a conversation"
        email={c.contactEmail}
        href={TALK}
      />
      <SeeAlso here="boring-marrow" items={seeAlso(c, "/boring-marrow")} />
    </div>
  );
}
