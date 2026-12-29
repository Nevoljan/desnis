// What each client does, what their website shows and how the work went. The site
// lines can be checked on the client's own site (last read 2026-12-29). The times
// in `built` come from the founders' own project timelines. Budgets stay out.
export type Client = {
  /** Must match the name on the showcase card. */
  name: string;
  group: WorkGroup;
  place?: string;
  /** What the company does, in one sentence. */
  about: string;
  /** What the website does, in one sentence. */
  site: string;
  /** How long it took, or what was special about it. A few words. */
  built?: string;
  /** Has a page of its own under /work. */
  slug?: string;
};

export const WORK_GROUPS = [
  "Energy and industry",
  "Software and services",
  "Communities and brands",
  "Food, wine and health",
] as const;
export type WorkGroup = (typeof WORK_GROUPS)[number];

export const CLIENTS: Client[] = [
  {
    name: "African Gas & Oil",
    group: "Energy and industry",
    place: "Mombasa, Kenya",
    about: "Imports, stores and dispatches LPG for East Africa.",
    site: "One page that follows the gas from the jetty to the truck.",
    slug: "african-gas-oil",
    built: "Written in custom code",
  },
  {
    name: "Compass Energy Solutions",
    group: "Energy and industry",
    place: "Kenya",
    about: "Commercial solar for businesses.",
    site: "A page for each way to pay for a system, and one for past projects.",
    slug: "compass-energy-solutions",
    built: "Webflow and Shopify",
  },
  {
    name: "Peak Energy",
    group: "Energy and industry",
    place: "Dubai, UAE",
    about: "An energy trading company.",
    site: "What it does, how it works and compliance on one page.",
    built: "Live in 2 days",
    slug: "peak-energy",
  },
  {
    name: "Bulkstream",
    group: "Energy and industry",
    place: "East Africa",
    about: "Bulk port terminals and logistics.",
    site: "Terminals, services, careers and news, plus a client login.",
    built: "Moved from WordPress in 2 weeks",
    slug: "bulkstream",
  },
  {
    name: "Invertolux",
    group: "Communities and brands",
    place: "Serbia",
    about: "A brand of inverter air conditioners.",
    site: "A page per model, plus installation, warranty and a catalogue.",
    built: "Designed in 2 days, built in 5",
  },
  {
    name: "CONROO",
    group: "Software and services",
    place: "Germany",
    about: "Connects trucks with container terminals and depots.",
    site: "Products, press and locations in German, English and French.",
    slug: "conroo",
    built: "Built in under 2 weeks",
  },
  {
    name: "incorporify",
    group: "Software and services",
    about: "Company formation for entrepreneurs who work across borders.",
    site: "Services, a resource hub and a form for new enquiries.",
    built: "Designed in 1 week",
  },
  {
    name: "UnderTheRadar",
    group: "Software and services",
    about: "A YouTube and post-production agency.",
    site: "The whole site works like a Google Doc.",
    built: "Live in under 3 days",
  },
  {
    name: "Veloura",
    group: "Software and services",
    about: "A rebranding agency.",
    site: "Services, a blog and a contact form.",
    built: "Built in under a week",
  },
  {
    name: "Outliers",
    group: "Communities and brands",
    about: "An application-only network for young entrepreneurs.",
    site: "A website that filters applicants, and an iPhone app for members.",
    slug: "outliers",
    built: "App built in 30 days",
  },
  {
    name: "SquidHaus",
    group: "Communities and brands",
    about: "Recruits video creators for Haus.",
    site: "One page with one action: apply.",
  },
  {
    name: "Letiti",
    group: "Communities and brands",
    about: "Fine jewellery.",
    site: "Logo, design and a shop with more than 100 products, ready for launch.",
    built: "Shop built in under 7 days",
  },
  {
    name: "Alta Napa",
    group: "Food, wine and health",
    place: "California, USA",
    about: "Distributes and exports Napa Valley wines.",
    site: "Seven pages for importers and partners, led by photography.",
    built: "Logo to website in 2 to 3 weeks",
    slug: "alta-napa",
  },
  {
    name: "Hessen Kräuter",
    group: "Food, wine and health",
    place: "Melsungen, Germany",
    about: "Grows fresh herbs all year round.",
    site: "One page in German and English, with a gallery.",
    built: "Live on day 2",
    slug: "hessen-krauter",
  },
  {
    name: "Veneda",
    group: "Food, wine and health",
    place: "Niš, Serbia",
    about: "A restaurant with rooms.",
    site: "Menu, gallery, reviews and directions on one page.",
    built: "Designed and live in 1 day",
  },
  {
    name: "Vilindent",
    group: "Food, wine and health",
    place: "Niš, Serbia",
    about: "A dental practice.",
    site: "More than 50 pages, with one for each treatment.",
    slug: "vilindent",
    built: "50+ pages in 1 month",
  },
];

export function client(name: string) {
  const found = CLIENTS.find((item) => item.name === name);
  // Fails the build when a client is renamed in one place only.
  if (!found) throw new Error(`No client named "${name}"`);
  return found;
}
