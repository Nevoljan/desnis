import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ServicePage,
  ServicePlans,
  ServicePoints,
  ServiceSection,
  ServiceWork,
} from "@/components/ServicePage";
import { assets } from "@/lib/assets";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Custom Web Design & Development",
  description: SERVICES.web.description,
  alternates: { canonical: SERVICES.web.href },
};

export default function WebDesignDevelopmentPage() {
  return (
    <ServicePage
      service="web"
      title={
        <>
          Custom web design and development by a{" "}
          <span className="whitespace-nowrap font-serif text-[1.125em] italic">hands-on team</span>
        </>
      }
      intro="Desnis designs, builds and launches websites in one team. You get a custom site made for your brand, and you get it faster, because we pair hands-on craft with AI."
      visual={
        <div className="relative aspect-[277/213] w-[340px] max-w-full">
          <Image src={assets.whatWeDo} alt="" fill sizes="340px" loading="eager" className="object-contain" />
        </div>
      }
    >
      <ServiceSection title="What every website comes with">
        <ServicePoints
          items={[
            {
              title: "A custom design",
              text: "The design is 100% custom and tailored to your brand, so the site looks like your business and not like a template.",
            },
            {
              title: "Every screen size",
              text: "We build for phones, tablets and computers from the start, so the site works properly on all of them. Google also reads the mobile version of your site first.",
            },
            {
              title: "Ready for Google",
              text: (
                <>
                  Every site is set up so people can find you in search. Multi-page websites also
                  get an advanced strategy for outranking your competition. Read more about{" "}
                  <Link href={SERVICES.seo.href}>SEO and AEO</Link>.
                </>
              ),
            },
            {
              title: "Yours to keep",
              text: "When it’s done, the site is 100% yours. There are no monthly agency fees.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="One page or a full website?"
        intro={
          <>
            It depends on how much you have to say, and on how many different searches you want to
            be found for. Prices for both are on our <Link href="/#pricing">pricing list</Link>.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "landing-page",
              text: "A single page with one job: turning visitors into clients. It suits a new business that needs a premium online presence fast. Lead forms are included, so people can reach you straight from the page.",
            },
            {
              slug: "premium",
              text: "A website with 5, 10 or 15+ pages, built to rank and convert. Each service or topic can have a page of its own, which gives Google more to show people. It comes with motion and animations, and a simple dashboard where you update text, images and blog posts yourself.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="How we work">
        <ServicePoints
          items={[
            {
              title: "One team from design to launch",
              text: "Design and development happen in the same team, so nothing has to be handed over from a design agency to a separate developer.",
            },
            {
              title: "Senior people, helped by AI",
              text: "We pair senior, hands-on craft with AI. That is how we ship faster than a traditional agency, without bloated teams or endless calls.",
            },
            {
              title: "Changes after launch",
              text: "With the Desnis Club or an Hour Package you buy hours and spend them on whatever the site needs next: design, code, SEO, copy or social media.",
            },
            {
              title: "iPhone apps too",
              text: (
                <>
                  We also design, build and launch iPhone apps. Outliers, a members app with chat,
                  events and payments, took 30 days. <Link href="/#ios-apps">See the app</Link>.
                </>
              ),
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="Our work"
        intro={
          <>
            Open a website to see it live. People from Outliers, CONROO and UnderTheRadar also talk
            about working with us in short videos on <Link href="/">our homepage</Link>.
          </>
        }
      >
        <ServiceWork names={["Outliers", "CONROO", "UnderTheRadar", "Hessen Kräuter"]} />
      </ServiceSection>
    </ServicePage>
  );
}
