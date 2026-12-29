import type { Metadata } from "next";
import Link from "next/link";
import { Article } from "@/components/Article";
import { Accent } from "@/components/PageShell";
import { INSIGHTS } from "@/lib/insights";
import { SERVICES } from "@/lib/services";

const insight = INSIGHTS.brandNameGoogle;

export const metadata: Metadata = {
  title: insight.metaTitle,
  description: insight.description,
  alternates: { canonical: insight.href },
};

export default function BrandNameArticle() {
  return (
    <Article
      insight={insight}
      title={
        <>
          Google couldn’t find <Accent>our own name</Accent>
        </>
      }
      intro="We wrote our name as DES/NIS everywhere on this website. People type “desnis”. To a search engine those are not the same thing. Here is what we found and what we changed."
      next={[
        {
          href: SERVICES.seo.href,
          meta: "Service",
          title: SERVICES.seo.name,
          text: SERVICES.seo.summary,
        },
        {
          href: INSIGHTS.landingPageCost.href,
          meta: "Article",
          title: INSIGHTS.landingPageCost.title,
          text: INSIGHTS.landingPageCost.description,
        },
      ]}
    >
      <h2>What we saw when we searched for ourselves</h2>
      <p>In December 2026 we typed our own name into Google three ways:</p>
      <ul>
        <li>
          <strong>des/nis</strong> showed our website first.
        </li>
        <li>
          <strong>desnis agency</strong> showed our website first.
        </li>
        <li>
          <strong>desnis</strong>, which is what people actually type, didn’t show us. Google suggested
          Desmos, the graphing calculator, and then results for a Lithuanian song called Dėsnis.
        </li>
      </ul>
      <p>So Google knew the website. It just didn’t connect it to the word.</p>

      <h2>Why a slash matters</h2>
      <p>
        The slash is part of our logo and it looks good there. But a slash separates words. A page that
        says DES/NIS in its title, headings and descriptions tells a search engine about “des” and
        “nis”. The word “desnis” was in our domain and almost nowhere else.
      </p>
      <p>
        The same happens with other clever spellings: a dot in the middle, a missing vowel, a number
        instead of a letter. They are fine in a logo. They are a problem when they are the only way the
        name is written.
      </p>

      <h2>What we changed</h2>
      <ol>
        <li>
          <strong>Titles.</strong> Every page title now starts with Desnis, followed by what the page is
          about.
        </li>
        <li>
          <strong>Text.</strong> Descriptions, the footer and the text on the page use Desnis. The logo
          kept its slash.
        </li>
        <li>
          <strong>Structured data.</strong> The code that tells Google who we are lists Desnis as the
          name, and DES/NIS and Desnis Agency as other names for the same company.
        </li>
        <li>
          <strong>The icon.</strong> Our website still had the default icon of the tool it was built
          with. Google shows that icon next to the result, so we replaced it with our own.
        </li>
        <li>
          <strong>The sitemap.</strong> We sent Google the list of our pages again in Search Console.
        </li>
      </ol>

      <h2>What we can’t control</h2>
      <p>
        None of this forces Google to show us. It has to visit the pages again, and it has to see that
        people who type “desnis” sometimes mean a web agency. That second part comes from other
        websites that mention the name and from people who search for it. It takes weeks or months.
      </p>
      <p>
        We publish this before we know how it ends. When we have numbers from Search Console, we will
        add them here, whichever way they go.
      </p>

      <h2>Check your own name in five minutes</h2>
      <ol>
        <li>Open a private window, so your history doesn’t change the results.</li>
        <li>Search for your name the way a customer would type it, without the special spelling.</li>
        <li>Search for the name together with what you do.</li>
        <li>
          Search for <strong>site:yourdomain.com</strong> and read the titles. That is what people see
          before they see your website.
        </li>
        <li>Look at the small icon next to the result. If it isn’t yours, that is a quick fix.</li>
      </ol>
      <p>
        If the second search finds you and the first doesn’t, you have the same problem we had.{" "}
        <Link href="/contact">Write to us</Link> if you would like a second pair of eyes.
      </p>
    </Article>
  );
}
