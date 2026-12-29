import type { Metadata } from "next";
import Link from "next/link";
import { Accent, PageSection, PageShell, Points, Questions } from "@/components/PageShell";
import { ServicePlans } from "@/components/ServicePage";
import { WorkGrid } from "@/components/WorkGrid";
import { euro, landingPagePrice, premiumPrices } from "@/lib/pricing";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Websites for Energy Companies",
  description:
    "Website design for oil, gas, LPG, solar and power companies. See live energy websites from Kenya, Dubai and Serbia, and what each has to explain.",
  alternates: { canonical: "/industries/energy" },
};

export default function EnergyPage() {
  return (
    <PageShell
      crumbs={[{ name: "Energy", href: "/industries/energy" }]}
      title={
        <>
          Website design for <Accent>energy companies</Accent>
        </>
      }
      intro="Our portfolio includes an LPG terminal, a solar company, an energy trader, a bulk port operator and an air conditioning brand. Here is what those websites have to do, and how each one does it."
    >
      <PageSection
        title="Energy and industry websites from our portfolio"
        intro="From Mombasa to Dubai and Belgrade. Each one explains a different business."
      >
        <WorkGrid
          names={["African Gas & Oil", "Compass Energy Solutions", "Peak Energy", "Bulkstream"]}
        />
      </PageSection>

      <PageSection
        title="What an energy website has to explain"
        intro="These companies rarely sell to someone passing by. The visitor is a buyer, a partner, a bank or a future employee, and each checks something else."
      >
        <Points
          items={[
            {
              title: "How the operation works",
              text: "African Gas & Oil walks visitors through four steps: receive, store, monitor, deliver. Someone who has never seen an LPG terminal understands it in a minute.",
            },
            {
              title: "How the customer pays",
              text: "Compass Energy sells solar in two ways: a power purchase agreement or a turnkey system. Each has a page of its own, because each buyer has other questions.",
            },
            {
              title: "Where you operate",
              text: "Peak Energy names the regions it focuses on, so a buyer knows at once whether to get in touch.",
            },
            {
              title: "That you can be trusted",
              text: "Compliance, safety, inspection and governance deserve a visible place. A partner who has to do due diligence will look for them first.",
            },
            {
              title: "Who is behind it",
              text: "Leadership, an address and a real phone number. In energy trading, where fake companies exist, this matters more than a slogan.",
            },
            {
              title: "Where existing clients go",
              text: "Bulkstream puts a client login and careers in the menu, so the same website serves clients and job seekers.",
            },
          ]}
        />
      </PageSection>

      <PageSection title="Products count as energy too">
        <Points
          items={[
            {
              title: "A page for every model",
              text: "Invertolux sells inverter air conditioners. Every model has its own page, so a person who searches for one lands on the right one.",
            },
            {
              title: "Help after the sale",
              text: "Installation, brackets, warranty and a catalogue in PDF are on the site, which answers questions before anyone has to call.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        title="What it costs"
        intro={
          <>
            The price depends on the number of pages, not on the industry. Everything is on our{" "}
            <Link href="/pricing">pricing page</Link>.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "landing-page",
              text: `One page for ${euro(landingPagePrice)}. Enough for a trader or a terminal that needs to look credible and be reachable.`,
            },
            {
              slug: "premium",
              text: `From ${euro(premiumPrices[0])}. For companies with several services, projects, news or product models.`,
            },
          ]}
        />
      </PageSection>

      <PageSection title="Common questions">
        <Questions
          items={[
            {
              question: "Do you work with companies outside Europe?",
              answer:
                "Yes. Websites in our portfolio belong to companies in Kenya, the United Arab Emirates, the United States, Germany and Serbia.",
            },
            {
              question: "We only have technical documents. Is that enough?",
              answer:
                "It is a good start. Copy can be part of the work: we turn a technical description into text that a buyer understands, and you check that it is still correct.",
            },
            {
              question: "Can the site be in more than one language?",
              answer: (
                <>
                  Yes. A site in our portfolio, <Link href="/work/conroo">CONROO</Link>, runs in German,
                  English and French.
                </>
              ),
            },
            {
              question: "Can you help us show up on Google?",
              answer: (
                <>
                  Yes, see <Link href={SERVICES.seo.href}>SEO and AEO</Link>. For narrow industrial
                  terms, a clear page about one service often does more than a long blog.
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </PageShell>
  );
}
