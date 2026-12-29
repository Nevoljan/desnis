// Every price on the site. The pricing cards, the pricing page, the landing page
// service, the Serbian page and the articles all read from here, so changing a
// price is one edit.

export const oneTime = [
  {
    name: "Landing Page",
    pages: ["1 pager"],
    prices: [2000],
    desc: "Perfect for new businesses needing a premium online presence fast. A beautifully crafted single-page website designed to convert visitors into clients.",
    features: [
      "Clean single-page layout designed to convert visitors fast.",
      "100% custom premium design tailored to your brand.",
      "Flawless experience on all phones, tablets, and computers.",
      "Ready-to-use lead forms so clients can reach out instantly.",
      "Standard search setup so people can easily find you on Google.",
      "100% yours with zero monthly agency fees.",
    ],
  },
  {
    name: "Premium",
    pages: ["5 pages", "10 pages", "15 pages+"],
    prices: [5000, 9000, 14000],
    desc: "A full multi-page website, engineered to rank and convert. Custom design, advanced search visibility, and the polish that makes visitors trust you.",
    features: [
      "Multi-page structure with options for 5, 10, or 15+ pages.",
      "100% custom premium design with high-end motion & animations.",
      "Flawless experience on all phones, tablets, and computers.",
      "Simple dashboard to update your text, images, or blog posts yourself.",
      "Advanced strategy to outrank your competition on Google.",
      "100% yours with zero monthly agency fees.",
    ],
  },
];

export const club = {
  price: 2500,
  tokens: 50,
  rate: 50,
  desc: "Continuous design, development, and strategy for your brand. The power of a dedicated digital team without the hiring overhead.",
  benefits: [
    "50 Monthly Tokens - Blazing fast execution at our most exclusive rate (€50/h).",
    "Same-Day Priority - Your tasks jump straight to the front of our daily queue.",
    "All-In-One - Use your tokens for anything: design, code, SEO, copy, or social media.",
    "Total Flexibility - Pause or cancel your membership anytime you want, no stress.",
  ],
};

export const hourPackageDesc =
  "Flexible, on-demand hours for businesses needing top-tier execution. Secure your package now and use the hours completely at your own pace.";

export const hourPlans = ["Basic", "Growth", "Scale"];
export const hourTiers = [
  {
    price: 500,
    tokens: 5,
    free: 0,
    rate: 100,
    benefits: ["48-Hour Response Time", "Valid for 6 Months", "Use your tokens for any needs", "0 Free Tokens"],
  },
  {
    price: 1200,
    tokens: 15,
    free: 1,
    rate: 80,
    benefits: ["24-Hour Response Time", "Valid for 12 Months", "Use your tokens for any needs", "1 Free Token"],
  },
  {
    price: 2450,
    tokens: 35,
    free: 2,
    rate: 70,
    benefits: ["Same-Day Turnaround", "Never Expires", "Use your tokens for any needs", "2 Free Tokens"],
  },
];

/** 24MADE, our separate product for smaller budgets. Prices as on 24made.com. */
export const made = { url: "https://24made.com/", rent: 99, buy: 999, sections: 6 };

/** "€2000", the way prices are written on the pricing cards. */
export const euro = (value: number) => `€${value}`;

export const landingPagePrice = oneTime[0].prices[0];
export const premiumPrices = oneTime[1].prices;
