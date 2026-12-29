import type { Metadata } from "next";
import Link from "next/link";
import { Article } from "@/components/Article";
import { Accent } from "@/components/PageShell";
import { INSIGHTS } from "@/lib/insights";
import { euro, hourTiers, landingPagePrice, made, premiumPrices } from "@/lib/pricing";
import { SERVICES } from "@/lib/services";

const insight = INSIGHTS.landingPageCost;

export const metadata: Metadata = {
  title: insight.metaTitle,
  description: insight.description,
  alternates: { canonical: insight.href },
};

export default function LandingPageCostArticle() {
  return (
    <Article
      insight={insight}
      title={
        <>
          What does a landing page cost, and <Accent>what are you paying for?</Accent>
        </>
      }
      intro={`At Desnis a custom landing page costs ${euro(landingPagePrice)}, paid once. That covers design, building, lead forms and search setup. You can get a page for much less, and sometimes you should.`}
      next={[
        {
          href: SERVICES.landing.href,
          meta: "Service",
          title: SERVICES.landing.name,
          text: SERVICES.landing.summary,
        },
        {
          href: "/pricing",
          meta: "Prices",
          title: "Every price in one table",
          text: "Landing pages, multi-page websites, hours and the monthly club.",
        },
        {
          href: INSIGHTS.brandNameGoogle.href,
          meta: "Article",
          title: INSIGHTS.brandNameGoogle.title,
          text: INSIGHTS.brandNameGoogle.description,
        },
      ]}
    >
      <h2>What the money pays for</h2>
      <p>
        A landing page looks small. It is one address and a few screens of scrolling. Most of the work
        is in deciding what goes on it, and that part doesn’t get smaller because the page is short.
      </p>
      <p>For {euro(landingPagePrice)} we do five things:</p>
      <ul>
        <li>
          <strong>Decide the order.</strong> What the visitor reads first, what proves it and where we
          ask them to act.
        </li>
        <li>
          <strong>Design the page.</strong> It is drawn for your brand and doesn’t start from a
          template.
        </li>
        <li>
          <strong>Build it.</strong> For phones, tablets and computers, so that it loads quickly on all
          of them.
        </li>
        <li>
          <strong>Connect the forms.</strong> An enquiry has to reach your inbox. It sounds obvious
          until you find a form that has been silent for weeks.
        </li>
        <li>
          <strong>Set it up for search.</strong> Title, description and structure, so people who look
          for you can find you.
        </li>
      </ul>
      <p>The page is yours when it’s done. We don’t charge a monthly fee to keep it online.</p>

      <h2>What makes a page cheaper or more expensive</h2>
      <p>Prices differ so much because people sell very different things under the same name. Ask about these four:</p>
      <ul>
        <li>
          <strong>Template or custom design.</strong> Filling in a template takes hours. Designing a
          page takes days.
        </li>
        <li>
          <strong>Who writes the text.</strong> If you bring finished copy, the job is smaller. If
          nobody mentions copy, assume it is not included.
        </li>
        <li>
          <strong>Photos, illustration and motion.</strong> A 3D animation can cost more than the rest
          of the page.
        </li>
        <li>
          <strong>What the form connects to.</strong> An email is simple. A CRM, payments or a booking
          calendar adds work.
        </li>
      </ul>

      <h2>When you should pay less</h2>
      <p>
        If you are testing an idea and don’t know yet whether anyone wants it, make the first page
        yourself in a website builder. It will not be beautiful, but it can answer the only question
        that matters at that point. Spend the rest on finding out what people say.
      </p>
      <p>
        If the idea works and you want a real page, but {euro(landingPagePrice)} is too much for now,
        look at{" "}
        <a href={made.url} target="_blank" rel="noopener">
          24MADE
        </a>
        . It is ours too, so we are not neutral here. You get one custom page of up to{" "}
        {made.sections} sections with one round of changes, for {euro(made.rent)} a month or{" "}
        {euro(made.buy)} once. It costs less because the frame is fixed: one brief, one page, live the
        next day. The two are <Link href="/pricing#desnis-or-24made">next to each other on our pricing page</Link>.
      </p>
      <p>
        A small change to a page you already have doesn’t need a new page either. A few hours are
        enough. Ours start at {euro(hourTiers[0].price)} for {hourTiers[0].tokens} hours.
      </p>

      <h2>When one page is too little</h2>
      <p>
        Google sends people to pages, not to companies. One page can do well for your name and for one
        topic. If you offer six services in three cities, a single page has to mention them all and
        explains none of them.
      </p>
      <p>
        Our multi-page websites start at {euro(premiumPrices[0])} for 5 pages. A dental practice from
        our portfolio, <Link href="/work/vilindent">Vilindent</Link>, has a page for every treatment,
        because that is how patients search.
      </p>

      <h2>Six questions to ask before you pay anyone</h2>
      <ol>
        <li>Is the design made for me, or is it a template?</li>
        <li>Who writes the text, and is it in the price?</li>
        <li>How many rounds of changes do I get?</li>
        <li>Who owns the page and the domain when we are done?</li>
        <li>What will I pay every month, and to whom?</li>
        <li>Can I see a page you made for someone else, live, on my phone?</li>
      </ol>
      <p>
        The last one tells you the most. You can try it on us: our{" "}
        <Link href="/work">work page</Link> links to live websites.
      </p>
    </Article>
  );
}
