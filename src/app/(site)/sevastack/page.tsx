import { getSiteContent } from "@/lib/content";
import { SevastackIllustration } from "../_components/illustrations";
import { ContactBand, PageHero, Points, Rail, SeeAlso, Steps } from "../_components/page-shell";
import { pageMeta } from "../_components/meta";
import { seeAlso } from "../_components/see-also";

export const revalidate = 60;
export const generateMetadata = () => pageMeta("Sevastack", "/sevastack", "sevastackBody");

export default async function Page() {
  const c = await getSiteContent("boringpe");
  return (
    <div data-page="sevastack">
      <PageHero art={<SevastackIllustration className="w-full h-auto" />} title="Sevastack" lead={c.sevastackBody} />
      <Rail title="What it runs" intro="The work an Indian NGO otherwise keeps in spreadsheets and separate tools.">
        <Points
          items={[
            { title: "Donors and receipts", body: "A record of donors, and 80G receipts issued from the same place." },
            { title: "FCRA and filings", body: "FCRA and the filing dates an NGO has to meet, kept on a calendar instead of in someone's memory." },
            { title: "Accounts", body: "Fund-wise books an auditor can read." },
            { title: "People", body: "Staff, payroll and volunteers." },
            { title: "CSR and grants", body: "Proposals, grants and the reporting that goes with them." },
            { title: "A public page", body: "A donation page and a site, so the organisation can be found and paid online." },
          ]}
        />
      </Rail>
      <Rail title="How an NGO starts" intro="The product lives at sevastack.in. This page is its place on Boring PE.">
        <Steps
          items={[
            { title: "Add the organisation", body: "The trust, society or Section 8 company, and the details the receipts and filings need." },
            { title: "Bring the donors across", body: "The people who already give, so the next receipt is not typed again by hand." },
            { title: "Issue receipts and watch the dates", body: "80G receipts from the donation, and the next FCRA or income-tax date in view." },
            { title: "Run the rest from the same record", body: "Accounts, people, volunteers and CSR, instead of a new tool for each." },
          ]}
        />
      </Rail>
      <Rail title="Where it sits">
        <Points
          items={[
            { title: "Software, not a fund", body: "Sevastack is the system a non-profit runs on. Impact Marrow is Boring PE's own social initiative. They are not the same thing." },
            { title: "Not the consulting", body: "Boring Marrow advises and operates. Sevastack is the software. An NGO can use one without the other." },
          ]}
        />
      </Rail>
      <ContactBand
        title="Open Sevastack"
        body="The software, the free start and a demo are on sevastack.in."
        label="Go to sevastack.in"
        email={c.contactEmail}
        href="https://sevastack.in"
      />
      <SeeAlso here="sevastack" items={seeAlso(c, "/sevastack")} />
    </div>
  );
}
