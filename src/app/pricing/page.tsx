import type { Metadata } from "next";
import Link from "next/link";
import { Accent, PageSection, PageShell, Points, Questions, WhatsAppButton, button } from "@/components/PageShell";
import { Container } from "@/components/Container";
import { MadeCompare } from "@/components/Made";
import { PricingTabs } from "@/components/PricingTabs";
import { Reveal } from "@/components/Reveal";
import { flowHover } from "@/components/ui/flow-hover-button";
import { club, euro, hourPlans, hourTiers, landingPagePrice, oneTime } from "@/lib/pricing";
import { pricingSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/services";

const description = `Website prices without a sales call: a landing page is ${euro(landingPagePrice)}, a multi-page website starts at ${euro(oneTime[1].prices[0])}, and hours cost ${euro(club.rate)} to ${euro(hourTiers[0].rate)}.`;

export const metadata: Metadata = {
  title: "Website & Design Pricing",
  description,
  alternates: { canonical: "/pricing" },
};

const [, premium] = oneTime;

// The cards show one option at a time. This table has all of them, so they can
// be compared, and read by search engines, without clicking through the tabs.
const rows = [
  { name: "Landing Page", option: "1 page", price: euro(landingPagePrice), hour: "Fixed price", terms: "One-time" },
  ...premium.pages.map((pages, index) => ({
    name: "Premium",
    option: pages.replace("pages+", "or more pages"),
    price: euro(premium.prices[index]),
    hour: "Fixed price",
    terms: "One-time",
  })),
  ...hourTiers.map((tier, index) => ({
    name: `Hour Package ${hourPlans[index]}`,
    option: tier.free ? `${tier.tokens} hours + ${tier.free} free` : `${tier.tokens} hours`,
    price: euro(tier.price),
    hour: euro(tier.rate),
    terms: tier.benefits[1],
  })),
  {
    name: "Desnis Club",
    option: `${club.tokens} hours a month`,
    price: `${euro(club.price)} a month`,
    hour: euro(club.rate),
    terms: "Pause or cancel anytime",
  },
];

export default function PricingPage() {
  return (
    <PageShell
      crumbs={[{ name: "Pricing", href: "/pricing" }]}
      title={
        <>
          Website prices, <Accent>out in the open</Accent>
        </>
      }
      intro={`A landing page costs ${euro(landingPagePrice)}. A website with 5 pages costs ${euro(premium.prices[0])}. Work by the hour costs between ${euro(club.rate)} and ${euro(hourTiers[0].rate)}, depending on how many hours you buy.`}
      actions={
        <>
          <Link href="/contact" className={flowHover("dark", button)}>
            Get in touch
          </Link>
          <WhatsAppButton />
        </>
      }
      schema={pricingSchema(description)}
    >
      <section className="border-t border-white/10 py-16 lg:py-24">
        <Container>
          <h2 className="sr-only">Packages</h2>
          <PricingTabs />
        </Container>
      </section>

      <PageSection title="Every price in one table" intro="One token is one hour of work.">
        <Reveal className="mt-12">
          {/* On phones the details move under the name and the price, so the
              price never ends up off screen. */}
          <table className="w-full border-collapse text-left text-base font-light">
            <thead className="text-sm text-white/65">
              <tr>
                <th scope="col" className="pb-4 pr-6 font-light">Package</th>
                <th scope="col" className="hidden pb-4 pr-6 font-light md:table-cell">What you get</th>
                <th scope="col" className="pb-4 text-right font-light md:pr-6 md:text-left">Price</th>
                <th scope="col" className="hidden pb-4 pr-6 font-light md:table-cell">Per hour</th>
                <th scope="col" className="hidden pb-4 font-light md:table-cell">Terms</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name + row.option} className="border-t border-white/10 align-top">
                  <th scope="row" className="py-4 pr-6 font-normal">
                    {row.name}
                    <span className="mt-1 block text-sm font-light text-white/65 md:hidden">{row.option}</span>
                  </th>
                  <td className="hidden py-4 pr-6 text-white/65 md:table-cell">{row.option}</td>
                  <td className="py-4 text-right tabular-nums md:pr-6 md:text-left">
                    {row.price}
                    <span className="mt-1 block text-sm text-white/65 md:hidden">
                      {row.hour.startsWith("€") ? `${row.hour} per hour` : row.terms}
                    </span>
                  </td>
                  <td className="hidden py-4 pr-6 tabular-nums text-white/65 md:table-cell">{row.hour}</td>
                  <td className="hidden py-4 text-white/65 md:table-cell">{row.terms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </PageSection>

      <PageSection title="Which one is for you?">
        <Points
          items={[
            {
              title: "You need to be online soon",
              text: (
                <>
                  Take the <Link href={SERVICES.landing.href}>landing page</Link>. One page is enough
                  for a new business, a single offer or a campaign.
                </>
              ),
            },
            {
              title: "You want to be found on Google",
              text: (
                <>
                  Take Premium. Search engines send people to pages, so each service, product or city
                  you want to rank for needs its own.{" "}
                  <Link href={SERVICES.seo.href}>How search works</Link>.
                </>
              ),
            },
            {
              title: "You have a site that needs work",
              text: "Take an Hour Package. Use it for fixes, new sections, copy or design, and keep the rest for later.",
            },
            {
              title: "You need something every week",
              text: "Take the Desnis Club. The hour is cheapest here and your tasks go to the front of the queue.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="desnis-or-24made"
        title="Desnis or 24MADE?"
        intro="24MADE is our other product, for businesses that want one good page and a small bill. The same two people make it. The difference is how much is decided for you."
      >
        <MadeCompare />
      </PageSection>

      <PageSection title="Common questions">
        <Questions
          items={[
            {
              question: "Do I pay anything after the website is done?",
              answer:
                "Not to us. A landing page or a Premium website is 100% yours, with no monthly agency fee. Your domain and hosting are paid to the companies that provide them.",
            },
            {
              question: "What is a token?",
              answer:
                "One token is one hour of our work. You can spend it on design, code, SEO, copy or social media.",
            },
            {
              question: "Do hours expire?",
              answer:
                "The 5-hour package is valid for 6 months and the 15-hour package for 12 months. The 35-hour package never expires.",
            },
            {
              question: "Can I pause or cancel the Desnis Club?",
              answer:
                "Yes, at any time. If you don’t like it after the first week, you get 75% of your money back.",
            },
            {
              question: "How fast do you start on a task?",
              answer:
                "It depends on the package. The response time is 48 hours for 5 hours of work, 24 hours for 15, and the same day for 35 hours and for the Desnis Club.",
            },
            {
              question: "How much does an app cost?",
              answer: (
                <>
                  There is no list price, because apps differ too much. Look at{" "}
                  <Link href={SERVICES.ios.href}>what we built for Outliers</Link> and tell us what
                  yours should do.
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </PageShell>
  );
}
