// Articles under /insights. The text lives in each article's own page; this list
// feeds the index, the structured data and the sitemap.
export const INSIGHTS = {
  landingPageCost: {
    href: "/insights/landing-page-cost",
    title: "What does a landing page cost, and what are you paying for?",
    metaTitle: "What Does a Landing Page Cost?",
    description:
      "Our landing page costs €2000. Here is what that pays for, what changes the price, when a cheaper option is better and what to ask any agency first.",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  brandNameGoogle: {
    href: "/insights/brand-name-google",
    title: "Google couldn’t find our own name. Here is what we changed",
    metaTitle: "Why Google Couldn’t Find Our Name",
    description:
      "We wrote our name with a slash, and Google read it as two words. What we found when we searched for ourselves, what we changed and what we can’t control.",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
} as const;

export type Insight = (typeof INSIGHTS)[keyof typeof INSIGHTS];
