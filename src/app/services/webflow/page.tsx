import type { Metadata } from "next";
import Link from "next/link";
import { Accent, Questions } from "@/components/PageShell";
import {
  ClientCard,
  ServicePage,
  ServicePlans,
  ServicePoints,
  ServiceSection,
} from "@/components/ServicePage";
import { WorkGrid } from "@/components/WorkGrid";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Webflow Development & Design",
  description: SERVICES.webflow.description,
  alternates: { canonical: SERVICES.webflow.href },
};

export default function WebflowPage() {
  return (
    <ServicePage
      service="webflow"
      title={
        <>
          Webflow development by people who <Accent>also design</Accent>
        </>
      }
      intro="Most of the websites in our portfolio run on Webflow, from one-page sites to one with three languages and more than 170 pages. We can build yours, or take over the one you have."
      visual={<ClientCard name="CONROO" sizes="278px" />}
    >
      <ServiceSection title="What we do in Webflow">
        <ServicePoints
          items={[
            {
              title: "New websites",
              text: "A custom design, built in Webflow with a structure your team can edit without breaking the layout.",
            },
            {
              title: "CMS and blog",
              text: "News, projects, locations or products become collections. You fill in a form and the page is made for you.",
            },
            {
              title: "More than one language",
              text: "Each language gets its own pages and addresses, so Google can show the right one to the right person.",
            },
            {
              title: "Moving from WordPress",
              text: (
                <>
                  We rebuild the site in Webflow and forward every old address to its new one.{" "}
                  <Link href="/work/bulkstream">Bulkstream</Link> moved in two weeks, with all 49 old
                  addresses still working.
                </>
              ),
            },
            {
              title: "Building your designer’s file",
              text: (
                <>
                  You have a finished design in Figma and need someone to build it. That is how we did{" "}
                  <Link href="/work/conroo">CONROO</Link>, live in under two weeks.
                </>
              ),
            },
            {
              title: "A shop",
              text: "Webflow together with Shopify, when you want to sell online and keep the design your own.",
            },
            {
              title: "Motion",
              text: "Animation that explains or guides, built with Webflow interactions or GSAP when the job needs more control.",
            },
            {
              title: "Work on an existing site",
              text: "New sections, a cleaner structure, slow pages, broken layouts on phones. We can start from the site you already have.",
            },
            {
              title: "Search setup",
              text: (
                <>
                  Titles, descriptions, redirects and structured data. Read more about{" "}
                  <Link href={SERVICES.seo.href}>SEO and AEO</Link>.
                </>
              ),
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="Webflow sites you can open now"
        intro="Four live sites that use Webflow in different ways."
      >
        <WorkGrid names={["CONROO", "Vilindent", "Bulkstream", "Outliers"]} />
      </ServiceSection>

      <ServiceSection
        title="Is Webflow right for you?"
        intro="It is a good tool, not the answer to everything. This is how we decide."
      >
        <ServicePoints
          items={[
            {
              title: "A good fit",
              text: "A company website, a landing page or a blog that your own team will update. You edit text and images on the page and publish without a developer.",
            },
            {
              title: "Not the best fit",
              text: "A web app with user accounts, a very large shop or a site that needs its own server. For those we write the code ourselves, as we did for the website you are on.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="How to order"
        intro={
          <>
            A new Webflow site has a fixed price. Work on an existing one is paid in hours. All prices
            are on our <Link href="/pricing">pricing page</Link>.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "premium",
              text: "A new website with 5, 10 or 15+ pages, custom design, motion and a dashboard for your team.",
            },
            {
              slug: "hour-package",
              text: "A set of hours for changes, fixes and new sections on the Webflow site you already have.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Common questions">
        <Questions
          items={[
            {
              question: "How long does a Webflow site take?",
              answer:
                "From our own projects: a one-page site in one or two days, CONROO with its CMS in under two weeks, and Vilindent with more than 50 pages in a month. Yours depends on the number of pages and on how much of the content is ready.",
            },
            {
              question: "Who owns the Webflow site?",
              answer: "You do. When the project is done, the site is 100% yours.",
            },
            {
              question: "Is there a monthly cost?",
              answer:
                "We don’t charge a monthly fee for a one-time project. Webflow itself charges for hosting, and that plan is between you and Webflow.",
            },
            {
              question: "Can you move my old website to Webflow?",
              answer: (
                  <>
                    Yes, we have done it for <Link href="/work/bulkstream">Bulkstream</Link> and{" "}
                    <Link href="/work/hessen-krauter">Hessen Kräuter</Link>. The part that matters most is
                    the redirects: every page that moves needs one, or Google and your visitors land on
                    an error.
                  </>
              ),
            },
            {
              question: "Can I edit the site myself?",
              answer:
                "Yes. You can change text, images and blog posts yourself. If you would rather not, use hours from a package and we will do it.",
            },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
}
