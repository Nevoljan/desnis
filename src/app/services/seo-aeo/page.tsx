import type { Metadata } from "next";
import Link from "next/link";
import { Stats } from "@/components/PageShell";
import { SearchCard } from "@/components/SearchCard";
import { ServicePage, ServicePlans, ServicePoints, ServiceSection } from "@/components/ServicePage";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "SEO & AEO for Google and AI Search",
  description: SERVICES.seo.description,
  alternates: { canonical: SERVICES.seo.href },
};

const vilindent = CASE_STUDIES.find(({ slug }) => slug === "vilindent")!.results!;

export default function SeoAeoPage() {
  return (
    <ServicePage
      service="seo"
      title={
        <>
          SEO and AEO: get found on{" "}
          <span className="font-serif text-[1.125em] italic">Google and AI search</span>
        </>
      }
      intro="People look for businesses on Google, and more and more of them ask an AI assistant instead. Desnis designs, builds and optimizes websites so that both can find you."
      visual={<SearchCard />}
    >
      <ServiceSection
        title="What is SEO, and what is AEO?"
        intro="They are two parts of the same job. AI search tools look things up on the web before they answer, so a page that is hard for Google to read is usually hard for them too."
      >
        <ServicePoints
          items={[
            {
              title: "SEO: search engine optimization",
              text: "SEO is the work that helps Google find your pages, understand them and show them to people who are searching for what you offer. It covers how the site is built, what the pages say and what other websites say about you.",
            },
            {
              title: "AEO: answer engine optimization",
              text: "AEO is the same idea for AI search, such as ChatGPT, Perplexity and Google’s AI Overviews. These tools read several pages and write one answer, often naming their sources. AEO makes your pages easy to understand and quote, so that you can be one of those sources.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="What helps a website get found">
        <ServicePoints
          items={[
            {
              title: "One page for each topic",
              text: "A homepage that mentions everything briefly rarely ranks for any of it. A page that explains one service properly has a better chance.",
            },
            {
              title: "A fast site on phones",
              text: "Google indexes the mobile version of your site, so that is the version that has to load quickly and show everything.",
            },
            {
              title: "Structure machines can read",
              text: "Titles, headings, descriptions and structured data tell Google and AI tools what a page is about and which business is behind it.",
            },
            {
              title: "Answers people can quote",
              text: "When a page answers a real question in its first few lines, an AI tool can use that passage as it is. It is easier for visitors to read, too.",
            },
            {
              title: "The same facts everywhere",
              text: "Your name, services and contact details should match on your website and on profiles such as LinkedIn. That helps search engines connect them to one business.",
            },
            {
              title: "Time",
              text: "Google has to visit a page again before a change can count. Expect to see results over weeks and months, not days.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="An example: Vilindent"
        intro={
          <>
            Vilindent is a dental practice in Niš. Before we rebuilt its website it did not rank on
            Google. A month and a half later it was on the first page. Read{" "}
            <Link href="/work/vilindent">what we did</Link>.
          </>
        }
      >
        <Stats items={vilindent.stats} />
        <p className="mt-10 max-w-[680px] text-sm font-light leading-6 text-white/65">
          {vilindent.source} Every city and industry is different, so this is an example and not a
          promise.
        </p>
      </ServiceSection>

      <ServiceSection
        title="How we can help"
        intro={
          <>
            Search work can be part of a new website, or something you add to the one you already
            have. Prices are on our <Link href="/pricing">pricing page</Link>.
          </>
        }
      >
        <ServicePlans
          plans={[
            {
              slug: "landing-page",
              text: "A new one-page website with the standard search setup, so people can easily find you on Google.",
            },
            {
              slug: "premium",
              text: "A new multi-page website, built to rank. It includes an advanced strategy for outranking your competition on Google.",
            },
            {
              slug: "desnis-club",
              text: "For ongoing work on your website. You get tokens every month, one token is one hour, and you can use them for SEO, copy, code or design. Pause or cancel anytime.",
            },
            {
              slug: "hour-package",
              text: "For a smaller job on the website you already have. You buy a set of hours and use them at your own pace.",
            },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
}
