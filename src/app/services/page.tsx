import type { Metadata } from "next";
import Link from "next/link";
import { Accent, LinkRows, PageSection, PageShell, Points } from "@/components/PageShell";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Web Design, SEO & App Services",
  description:
    "Everything Desnis does: websites, landing pages, Webflow, SEO and AEO, social media and iPhone apps. One team, public prices and no monthly agency fees.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell
      crumbs={[{ name: "Services", href: "/services" }]}
      title={
        <>
          One team for your <Accent>entire web presence</Accent>
        </>
      }
      intro="We design and build your website, help people find it on Google and AI search, and create the content around it. We build iPhone apps too."
    >
      <PageSection title="What we do">
        <LinkRows
          items={Object.values(SERVICES).map((service) => ({
            href: service.href,
            title: service.name,
            text: service.summary,
          }))}
        />
      </PageSection>

      <PageSection title="Two ways to work with us">
        <Points
          items={[
            {
              title: "A fixed price for a new website",
              text: (
                <>
                  A landing page or a multi-page website is a one-time project with a price you know
                  in advance. When it’s done, it’s 100% yours. See the{" "}
                  <Link href="/pricing">prices</Link>.
                </>
              ),
            },
            {
              title: "Hours for everything else",
              text: (
                <>
                  Join the Desnis Club or buy an Hour Package. You use the hours for design, code,
                  SEO, copy or social media, on a new site or the one you already have.
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </PageShell>
  );
}
