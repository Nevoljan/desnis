import type { Metadata } from "next";
import Link from "next/link";
import {
  ClientCard,
  ServicePage,
  ServicePlans,
  ServicePoints,
  ServiceSection,
} from "@/components/ServicePage";
import { SocialStack } from "@/components/SocialStack";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Social Media Content & Collateral",
  description: SERVICES.social.description,
  alternates: { canonical: SERVICES.social.href },
};

export default function SocialMediaPage() {
  return (
    <ServicePage
      service="social"
      title={
        <>
          Social media and collateral that{" "}
          <span className="font-serif text-[1.125em] italic">match your website</span>
        </>
      }
      intro="Your website is only one of the places where people meet your brand. Desnis also makes the social media content and ad creatives around it, so every piece looks like it came from the same company."
      visual={<SocialStack />}
    >
      <ServiceSection title="What this covers">
        <ServicePoints
          items={[
            {
              title: "Social media content",
              text: "Content for your channels in the same style as your website. It keeps your brand in front of people after the site is live.",
            },
            {
              title: "Ad creatives",
              text: "The image and headline of a paid ad. A good one makes a single point, clearly enough to read while scrolling.",
            },
            {
              title: "Brand collateral",
              text: "Collateral is everything else a company uses to present itself: presentations and pitch decks, a logo and the rules for using it, brochures. Tell us what you need and we will say if it’s for us.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Why one team should make all of it">
        <ServicePoints
          items={[
            {
              title: "One look",
              text: "Colors, type and photos stay the same from an ad to the page it opens, so people know they are in the right place.",
            },
            {
              title: "Nobody new to brief",
              text: "If we built your website, we already know your brand. You don’t have to explain your business to a second agency.",
            },
            {
              title: "An ad needs a good page",
              text: (
                <>
                  An ad only gets someone to click. The page they land on has to do the rest, and we{" "}
                  <Link href={SERVICES.web.href}>design and build that page</Link> too.
                </>
              ),
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="An example: Invertolux"
        intro="The two ad creatives at the top of this page are for Invertolux, a brand of inverter air conditioners. One headline says the unit runs reliably and quietly, the other that it saves energy. Each ad makes one point and has its own image. The Invertolux website is in our portfolio too."
        aside={<ClientCard name="Invertolux" className="max-sm:w-full" sizes="(min-width: 640px) 278px, 100vw" />}
      />

      <ServiceSection
        title="It starts with the logo"
        intro={
          <>
            If the brand itself isn’t there yet, we start with it. For{" "}
            <Link href="/work/alta-napa">Alta Napa</Link>, a wine exporter from California, we drew 20
            logo variations before one was approved. The website came after that.
          </>
        }
        aside={<ClientCard name="Alta Napa" className="max-sm:w-full" sizes="(min-width: 640px) 278px, 100vw" />}
      />

      <ServiceSection
        title="How to order"
        intro={
          <>
            Social media and collateral are paid for in tokens, and one token is one hour of work.
            Prices are on our <Link href="/pricing">pricing page</Link>.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "desnis-club",
              text: "For a brand that needs new content every month. You get tokens each month and use them for social media, design, copy or anything else we do. Pause or cancel anytime.",
            },
            {
              slug: "hour-package",
              text: "For a single campaign or a few pieces of collateral. You buy a set of hours and use them at your own pace.",
            },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
}
