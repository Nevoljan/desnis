import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MadeCompare } from "@/components/Made";
import { Accent, Questions } from "@/components/PageShell";
import { ServicePage, ServicePlans, ServicePoints, ServiceSection } from "@/components/ServicePage";
import { WorkGrid } from "@/components/WorkGrid";
import { assets } from "@/lib/assets";
import { euro, landingPagePrice, premiumPrices } from "@/lib/pricing";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: `Landing Page Design for ${euro(landingPagePrice)}`,
  description: SERVICES.landing.description,
  alternates: { canonical: SERVICES.landing.href },
};

export default function LandingPagesPage() {
  return (
    <ServicePage
      service="landing"
      price={landingPagePrice}
      title={
        <>
          Landing page design that turns <Accent>visitors into clients</Accent>
        </>
      }
      intro={`One page, one offer and one thing to do next. We design it for your brand, build it and launch it for ${euro(landingPagePrice)}, with no monthly agency fees.`}
      visual={
        <div className="relative aspect-[277/213] w-[340px] max-w-full overflow-hidden rounded-xl">
          <Image src={assets.whatWeDo} alt="" fill sizes="340px" className="object-contain" />
        </div>
      }
    >
      <ServiceSection title={`What ${euro(landingPagePrice)} includes`}>
        <ServicePoints
          items={[
            {
              title: "A design made for you",
              text: "The page is 100% custom and follows your brand. It doesn’t start from a template that a competitor could be using too.",
            },
            {
              title: "A layout built to convert",
              text: "A clean single page that says what you offer, why it can be trusted and what to do next, in that order.",
            },
            {
              title: "Lead forms",
              text: "People can reach you straight from the page. The forms are ready to use on the day the page goes live.",
            },
            {
              title: "Phones, tablets and computers",
              text: "The page is built for every screen size, because an ad or a shared link is often opened on a phone first.",
            },
            {
              title: "Standard search setup",
              text: "The title, description and structure are in place, so people who look for you by name can find you on Google.",
            },
            {
              title: "Full ownership",
              text: "The finished page is 100% yours. You don’t pay us a monthly fee to keep it.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="What makes a landing page work"
        intro="A homepage has to serve everyone who might visit. A landing page has it easier: it knows why people came."
      >
        <ServicePoints
          items={[
            {
              title: "It keeps the promise of the ad",
              text: "If the ad says one thing and the page says another, people leave. The first line of the page should repeat what they clicked on.",
            },
            {
              title: "It asks for one thing",
              text: "A page with five buttons makes people choose. A page with one makes them decide.",
            },
            {
              title: "It answers doubts early",
              text: "Price, time and proof are the questions most people have. Leaving them out doesn’t make them go away.",
            },
            {
              title: "It loads before people lose interest",
              text: "Large images and extra scripts slow a page down, most of all on a phone. A single page has no excuse to be slow.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="One-page websites from our portfolio"
        intro="Different businesses, one page each. Open them to see how they read from top to bottom."
      >
        <WorkGrid names={["African Gas & Oil", "Peak Energy", "Hessen Kräuter", "Veneda"]} />
      </ServiceSection>

      <ServiceSection
        title="When one page is not enough"
        intro={
          <>
            A single page can rank for your name and one topic. If you want to be found for several
            services or cities, each needs a page of its own. That is what Premium is for, from{" "}
            {euro(premiumPrices[0])}.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "landing-page",
              text: `One custom page for ${euro(landingPagePrice)}. It suits a new business, a single offer or a campaign.`,
            },
            {
              slug: "premium",
              text: `A website with 5, 10 or 15+ pages from ${euro(premiumPrices[0])}, with a dashboard where you edit text, images and blog posts yourself.`,
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="When a simpler page is enough"
        intro={`Not every business needs a ${euro(landingPagePrice)} page on day one. That is why we made 24MADE, a separate product with a smaller price and a tighter frame. This is how to choose.`}
      >
        <MadeCompare />
      </ServiceSection>

      <ServiceSection title="Common questions">
        <Questions
          items={[
            {
              question: "What do you need from me to start?",
              answer:
                "What you sell, who it is for and what a visitor should do on the page. A logo, photos and existing texts help, so send what you have.",
            },
            {
              question: "How long does it take?",
              answer: (
                <>
                  Usually days or a few weeks, depending on what you have ready. The page for{" "}
                  <Link href="/work/peak-energy">Peak Energy</Link> took two days and the one for{" "}
                  <Link href="/work/african-gas-oil">African Gas &amp; Oil</Link> less than a week.
                </>
              ),
            },
            {
              question: "Can the page grow into a full website later?",
              answer: (
                <>
                  Yes. You can add pages with an Hour Package or the Desnis Club, or move to a
                  multi-page website. All options are on the <Link href="/pricing">pricing page</Link>.
                </>
              ),
            },
            {
              question: "Do you also make the ads that lead to the page?",
              answer: (
                <>
                  Yes. Ad creatives are part of our{" "}
                  <Link href={SERVICES.social.href}>social media and collateral</Link> work, so the ad
                  and the page can look like one piece.
                </>
              ),
            },
            {
              question: "Why does it cost more than a template?",
              answer: (
                <>
                  Because someone designs it for your business instead of filling in a layout. We wrote
                  down where the money goes in{" "}
                  <Link href="/insights/landing-page-cost">what a landing page costs</Link>.
                </>
              ),
            },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
}
