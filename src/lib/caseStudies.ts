import type { ServiceKey } from "./services";

// One page per project under /work. What the site does can be seen on the site
// itself. Our part and the times come from the founders' project timelines, and
// results name their source and month. When a client brought the design or a
// template, the page says so.
export type Stat = { value: string; label: string; note?: string };

export type CaseStudy = {
  slug: string;
  /** Must match the client's name in lib/work.ts. */
  client: string;
  /** Page title in search results, without the brand. */
  metaTitle: string;
  description: string;
  title: string;
  /** The end of the title, set in the serif italic. */
  accent: string;
  intro: string;
  facts: { label: string; value: string }[];
  /** Numbers from the client's own reports, with the source spelled out. */
  results?: { title: string; intro: string; stats: Stat[]; source: string };
  sections: { title: string; intro?: string; points: { title: string; text: string }[] }[];
  /** Shows the app film from the homepage. */
  showApp?: boolean;
  services: ServiceKey[];
};

// The order decides which project each page links to next. Keep African Gas & Oil and
// Bulkstream apart: the client asked us not to connect the two.
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "outliers",
    client: "Outliers",
    metaTitle: "Outliers Website & iPhone App",
    description:
      "Outliers is an application-only network for young entrepreneurs. Its website filters applicants, and its iPhone app, built in 30 days, brings members together.",
    title: "A website that filters, and an app",
    accent: "for those who get in",
    intro:
      "Outliers is an application-only network for young entrepreneurs, founded by Lukas Pakter. The website decides who applies. The iPhone app is where members meet.",
    facts: [
      { label: "Industry", value: "Membership network" },
      { label: "Website", value: "Webflow, rebuilt in 1 day" },
      { label: "App", value: "iPhone, built in 30 days" },
    ],
    sections: [
      {
        title: "Two versions, and the second one stayed",
        points: [
          {
            title: "First, the client’s direction",
            text: "We drew the logo in many variations until one was approved. Then we designed and launched a first website the way the client imagined it.",
          },
          {
            title: "Then, ours",
            text: "When Outliers wanted something new, we proposed a full redesign. That version is still live.",
          },
          {
            title: "One day to rebuild it",
            text: "The homepage and three more pages were developed in a single day, with an opening animation made only for this site.",
          },
        ],
      },
      {
        title: "The website says no politely",
        intro: "Most websites try to get as many enquiries as they can. This one needs fewer and better ones.",
        points: [
          {
            title: "A quiet first screen",
            text: "The site opens with a line that draws itself and one way in. It looks like a private club, because it is one.",
          },
          {
            title: "The bar is written down",
            text: "The About page says who can apply and what is expected of them. People who don’t qualify find out before they fill in a form.",
          },
          {
            title: "Members speak for it",
            text: "Founders who are already in the group explain what they get out of it, in their own words.",
          },
          {
            title: "One action",
            text: "Everything leads to Apply. There is no newsletter, no chat window and no second offer next to it.",
          },
        ],
      },
      {
        title: "The app gives members one place",
        intro: "We designed and built it end to end in 30 days, together with its backend and an admin dashboard.",
        points: [
          { title: "Home feed", text: "The next event, a featured member and news from the group on the first screen." },
          { title: "Member directory", text: "Members find each other by looking, without asking who is in the group." },
          { title: "Direct chat", text: "People talk inside the app and don’t have to exchange phone numbers first." },
          { title: "Events, payments and businesses", text: "Members join an event and pay in one place, and list the companies they run." },
        ],
      },
    ],
    showApp: true,
    services: ["ios", "webflow"],
  },
  {
    slug: "vilindent",
    client: "Vilindent",
    metaTitle: "Vilindent Dental Website & SEO Results",
    description:
      "How a dental practice in Niš, Serbia, went from not ranking to Google’s first page in a month and a half, with 50+ custom pages and monthly SEO work.",
    title: "A dental website with",
    accent: "a page for every treatment",
    intro:
      "Vilindent is a dental practice in Niš, Serbia. People don’t search for a dental practice in general. They search for an implant, whitening or a crown, and the website is organised the same way.",
    facts: [
      { label: "Industry", value: "Dentistry" },
      { label: "Location", value: "Niš, Serbia" },
      { label: "Website", value: "Webflow, Serbian" },
      { label: "Size", value: "50+ pages in 1 month" },
    ],
    results: {
      title: "From not ranking to the first page",
      intro: "Before the rebuild the practice did not rank on Google. A month and a half later it was on the first page. This is one month, October 2026, in a city of about 250,000 people.",
      stats: [
        { value: "256", label: "clicks from Google Search", note: "Shown 7,900 times" },
        { value: "34", label: "phone calls from Google", note: "88% more than in September" },
        { value: "496", label: "people saw the Google profile", note: "55% more than a year before" },
      ],
      source:
        "Sources: Google Search Console and Google Business Profile, October 2026. The searches that bring the most people are “stomatolog niš” and “zubar niš”, Serbian for dentist in Niš.",
    },
    sections: [
      {
        title: "Built around what patients search for",
        points: [
          {
            title: "One treatment, one page",
            text: "About 30 pages cover single treatments. Each explains one thing properly, which one long list of services can’t do.",
          },
          {
            title: "Prices are public",
            text: "The practice has a price list on the site. Patients compare prices anyway, and this way they compare the right ones.",
          },
          {
            title: "Articles for the questions before that",
            text: "A small blog answers what people ask before they are ready to book.",
          },
        ],
      },
      {
        title: "The work behind the numbers",
        intro: "A new design was only the start. The rest is done month by month.",
        points: [
          {
            title: "Research first",
            text: "We looked at competitors and at what people in Niš search for, and planned the pages from that list.",
          },
          {
            title: "Old addresses still work",
            text: "Links to the previous website lead to the matching new page, so an old search result doesn’t end in an error.",
          },
          {
            title: "A dentist signs the text",
            text: "All 30 treatment pages say which dentist reviewed them and when. For health topics, readers and Google both look for that.",
          },
          {
            title: "Lighter pages",
            text: "Fonts went from about 1 MB to 176 KB, so the site opens faster on a phone.",
          },
          {
            title: "The Google profile",
            text: "Opening hours, photos, categories and replies to reviews are kept up to date, because many patients never get past the map.",
          },
          {
            title: "One name everywhere",
            text: "The same name, address and phone number stand on the website, on Apple and Bing maps and in local directories.",
          },
        ],
      },
      {
        title: "Built to calm people down",
        intro: "Many people are afraid of the dentist. The site takes that seriously.",
        points: [
          {
            title: "Before and after",
            text: "A gallery shows the practice’s own work, so patients know what to expect.",
          },
          {
            title: "Easy to reach",
            text: "Phone, opening hours and a map are always close. Someone in pain shouldn’t have to look for them.",
          },
        ],
      },
    ],
    services: ["seo", "webflow"],
  },
  {
    slug: "african-gas-oil",
    client: "African Gas & Oil",
    metaTitle: "African Gas & Oil LPG Terminal Website",
    description:
      "African Gas & Oil runs an LPG terminal in Mombasa. Its one-page website follows the gas from the jetty to the truck, with a film, safety and leadership.",
    title: "An LPG terminal, explained",
    accent: "in four steps",
    intro:
      "African Gas & Oil (AGOL) receives, stores and dispatches LPG in Mombasa, Kenya. Few people have seen a terminal like this from the inside, so the website takes them through it.",
    facts: [
      { label: "Industry", value: "Oil and gas" },
      { label: "Location", value: "Mombasa, Kenya" },
      { label: "Website", value: "One page, custom code" },
      { label: "Live since", value: "November 2026" },
    ],
    sections: [
      {
        title: "The page follows the gas",
        intro: "The order of the page is the order of the work, so nobody needs a diagram to follow it.",
        points: [
          { title: "Receive", text: "A vessel docks at the jetty and the transfer begins." },
          { title: "Store", text: "The gas moves through insulated pipelines into bullet tanks." },
          { title: "Monitor", text: "A control room follows pressure, volume and safety around the clock." },
          { title: "Deliver", text: "Trucks load at an automated gantry and leave for customers across East Africa." },
        ],
      },
      {
        title: "Built for people who check",
        points: [
          {
            title: "The facts come first",
            text: "Storage capacity and the markets AGOL serves are near the top, where a buyer looks for them.",
          },
          {
            title: "Safety has its own section",
            text: "For an LPG terminal, safety is what a partner asks about first, so it isn’t hidden in a brochure.",
          },
          {
            title: "A film instead of stock photos",
            text: "Visitors can watch the real terminal at work without leaving the page.",
          },
          {
            title: "Names and faces",
            text: "The leadership section shows who runs the company, right before the contact form.",
          },
        ],
      },
      {
        title: "Written by hand",
        intro: "Most of our websites run on Webflow. This one is plain code, because one page with a lot of film and photography doesn’t need more.",
        points: [
          {
            title: "A first screen that moves",
            text: "The page opens with a slow loop from the terminal. Phones get their own upright version.",
          },
          {
            title: "The film waits for a click",
            text: "It is four minutes long and heavy, so nothing of it loads until someone presses play.",
          },
          {
            title: "Eight managers, one row",
            text: "Each person has a portrait and two sentences, so the row reads quickly and nobody gets more space than the next.",
          },
        ],
      },
    ],
    services: ["landing", "web"],
  },
  {
    slug: "conroo",
    client: "CONROO",
    metaTitle: "CONROO Logistics Software Website",
    description:
      "CONROO connects trucks with container terminals. Its Webflow website covers four products in German, English and French on more than 170 pages.",
    title: "Four products, three languages,",
    accent: "one website",
    intro:
      "CONROO makes software that connects trucks with container terminals and depots. Its website has to speak to terminal managers, truck drivers and the press, in German, English and French.",
    facts: [
      { label: "Industry", value: "Logistics software" },
      { label: "Location", value: "Nuremberg, Germany" },
      { label: "Our part", value: "Webflow development" },
      { label: "Time", value: "Under 2 weeks" },
      { label: "Languages", value: "German, English, French" },
      { label: "Size", value: "More than 170 pages" },
    ],
    sections: [
      {
        title: "From a finished design to a working website",
        intro: "CONROO came with a complete design in Figma. Our job was to build it so that their team could run it alone.",
        points: [
          {
            title: "Live in under two weeks",
            text: "We built between 25 and 50 pages in Webflow, all custom. The site has grown since then without a new design.",
          },
          {
            title: "One place to edit",
            text: "News, press and locations come from a CMS. The team adds an entry and the page appears, in the same design as the rest.",
          },
          {
            title: "Every language has its own addresses",
            text: "German is the default, and English and French have matching pages. Google can show each visitor the right version.",
          },
        ],
      },
      {
        title: "A clear path for each visitor",
        intro: "What the design gets right, and what the build had to support.",
        points: [
          {
            title: "A page for each product",
            text: "Gate Pass, Pre Connect, Gate Connect and Yard Connect each solve one step at a terminal, and each has its own page.",
          },
          {
            title: "Drivers and buyers don’t share a form",
            text: "Support for truckers and Contact Sales are separate. A driver at the gate gets help, and a terminal manager reaches the right person.",
          },
          {
            title: "A page for each location",
            text: "Terminals and depots have pages of their own, so someone who searches for one can land on it.",
          },
          {
            title: "Customers do the convincing",
            text: "Terminal directors and forwarders say what changed for them, with their name, role and company next to the quote.",
          },
        ],
      },
    ],
    services: ["webflow", "web"],
  },
  {
    slug: "alta-napa",
    client: "Alta Napa",
    metaTitle: "Alta Napa Wine Branding & Website",
    description:
      "Alta Napa exports Napa Valley wines. We drew 20 logo variations, designed the brand and built its Webflow website in two to three weeks.",
    title: "A Napa Valley wine brand,",
    accent: "from logo to website",
    intro:
      "Alta Napa represents Napa Valley wineries and exports their wines. We made the logo first, then a website that looks like it belongs to the same bottle.",
    facts: [
      { label: "Industry", value: "Wine distribution and export" },
      { label: "Location", value: "California, USA" },
      { label: "Website", value: "Webflow, seven pages" },
      { label: "Time", value: "2 to 3 weeks" },
    ],
    sections: [
      {
        title: "The brand",
        points: [
          {
            title: "20 logos, one mark",
            text: "We drew 20 variations before one was approved. It is easier to choose when you can see what you are saying no to.",
          },
          {
            title: "The valley sells the wine",
            text: "Landscape, soil and altitude come before the bottles, because the place is what a buyer abroad is paying for.",
          },
          {
            title: "A film for the first screen",
            text: "The opening video was produced with AI. Everything around it was designed and built by hand.",
          },
        ],
      },
      {
        title: "The website",
        points: [
          {
            title: "Two doors",
            text: "One button leads to the wines and one to the export programme. A guest and an importer don’t need the same page.",
          },
          {
            title: "Export explained",
            text: "Partners read how distribution works, from the winery to delivery, before they write.",
          },
          {
            title: "Ready for a shop",
            text: "The structure is prepared for online sales, so adding them later doesn’t mean starting over.",
          },
        ],
      },
    ],
    services: ["web", "social"],
  },
  {
    slug: "bulkstream",
    client: "Bulkstream",
    metaTitle: "Bulkstream WordPress to Webflow Migration",
    description:
      "Bulkstream runs bulk terminals in East Africa. We moved its website from WordPress to Webflow in two weeks and kept all 49 old addresses working.",
    title: "From WordPress to Webflow,",
    accent: "with every old link working",
    intro:
      "Bulkstream runs bulk terminals and logistics in East Africa. Its website had to leave WordPress without losing what Google and its visitors already knew about it.",
    facts: [
      { label: "Industry", value: "Bulk terminals and logistics" },
      { label: "Location", value: "East Africa" },
      { label: "Website", value: "WordPress to Webflow" },
      { label: "Time", value: "2 weeks" },
    ],
    sections: [
      {
        title: "The move",
        points: [
          {
            title: "Rebuilt from the live site",
            text: "There were no design files. We used the old website as the drawing and rebuilt it in Webflow in one week.",
          },
          {
            title: "49 old addresses, all still working",
            text: "We collected them from the old sitemap, WordPress and web archives. 9 stayed the same, and 40 now forward to a new page. We tested every one after launch.",
          },
          {
            title: "Fewer things to maintain",
            text: "The team kept one collection, News. It adds an article, and the page appears in the design of the site.",
          },
        ],
      },
      {
        title: "Clearer to Google than before",
        points: [
          {
            title: "Titles that say what the page is",
            text: "“Ports & Terminals” became “Dry & Liquid Bulk Terminals, Port of Mombasa”. One of them can be found by someone who doesn’t know the company.",
          },
          {
            title: "Facts a machine can read",
            text: "Terminals, services, people and locations are described in structured data, the format search engines and AI tools use to understand a business.",
          },
          {
            title: "Numbers where shippers look",
            text: "Storage capacity for grain, clinker, fertiliser and edible oil is listed by location, not buried in a paragraph.",
          },
        ],
      },
    ],
    services: ["webflow", "seo"],
  },
  {
    slug: "peak-energy",
    client: "Peak Energy",
    metaTitle: "Peak Energy Website, Live in 2 Days",
    description:
      "Peak Energy is an energy trading company in Dubai. We wrote, designed and built its one-page website in two days, with compliance in plain sight.",
    title: "An energy trading website,",
    accent: "live in two days",
    intro:
      "Peak Energy FZCO is an energy trading company in Dubai. Banks, suppliers and buyers look up a company like that before they reply to it, so the website had to be ready quickly and hold up when someone checks.",
    facts: [
      { label: "Industry", value: "Energy trading" },
      { label: "Location", value: "Dubai, UAE" },
      { label: "Website", value: "One page, English" },
      { label: "Time", value: "2 days" },
    ],
    sections: [
      {
        title: "Two days, in order",
        points: [
          {
            title: "Day one: design",
            text: "The page was designed and approved on the same day.",
          },
          {
            title: "Day one, at the same time: words",
            text: "While the design took shape, we studied competitors, wrote the copy and prepared the page for search.",
          },
          {
            title: "Day two: build and launch",
            text: "Custom development, helped by AI, and the site was online.",
          },
        ],
      },
      {
        title: "Written for people who check",
        points: [
          {
            title: "Three businesses, kept apart",
            text: "Oil and gas trading, power generation and renewable energy each get a few lines of their own.",
          },
          {
            title: "How a cargo moves",
            text: "Sourcing, shipping, inspection and settlement are four numbered steps, so a buyer sees who takes care of what.",
          },
          {
            title: "Markets by name",
            text: "The page names the regions the company works in, and a buyer knows at once whether to get in touch.",
          },
          {
            title: "Compliance in the menu",
            text: "It has its own section, one click from the top. For some visitors it is the reason they came.",
          },
        ],
      },
    ],
    services: ["landing", "webflow"],
  },
  {
    slug: "compass-energy-solutions",
    client: "Compass Energy Solutions",
    metaTitle: "Compass Energy Solar Company Website",
    description:
      "Compass Energy Solutions brings commercial solar to businesses in Kenya. Its website explains two ways to pay for a system and who qualifies.",
    title: "Commercial solar,",
    accent: "without the jargon",
    intro:
      "Compass Energy Solutions installs solar power for businesses in Kenya. The hard part of selling it is not the panels but the contract, so the website is built around that.",
    facts: [
      { label: "Industry", value: "Solar energy" },
      { label: "Location", value: "Kenya" },
      { label: "Website", value: "Webflow with a CMS, English" },
    ],
    sections: [
      {
        title: "Started from a template, ended as their own",
        points: [
          {
            title: "The client had already chosen",
            text: "Compass came with a template it liked. We kept it as a base and reworked it until it fitted the business.",
          },
          {
            title: "Motion nobody asked for",
            text: "We added custom interactions and animation on our own initiative, to make a technical subject easier to follow.",
          },
          {
            title: "A second job",
            text: "Compass came back for an online shop, which we built with Webflow and Shopify.",
          },
        ],
      },
      {
        title: "Two contracts, two pages",
        intro: "A company can get solar without buying it, or pay for a system it owns. The site keeps the two apart.",
        points: [
          {
            title: "Power purchase agreement (PPA)",
            text: "Compass pays for the system and owns it, and the client buys the electricity. This page is for companies that don’t want an upfront cost.",
          },
          {
            title: "Engineering, procurement and construction (EPC)",
            text: "The client owns the system, and Compass sources, installs and maintains it. This page is for companies that want to invest.",
          },
        ],
      },
      {
        title: "Fewer calls that lead nowhere",
        points: [
          {
            title: "The button asks a question",
            text: "It says See If You Qualify. That is what a business owner wants to know before talking to sales.",
          },
          {
            title: "Projects you can filter",
            text: "Past installations are sorted, so a factory can look at factories.",
          },
          {
            title: "Questions answered in advance",
            text: "Price, how long it takes and what happens if the grid price changes are covered on the page.",
          },
        ],
      },
    ],
    services: ["webflow", "seo"],
  },
  {
    slug: "hessen-krauter",
    client: "Hessen Kräuter",
    metaTitle: "Hessen Kräuter: WordPress to Webflow",
    description:
      "Hessen Kräuter grows fresh herbs in Germany. We redesigned its website, moved it from WordPress to Webflow and launched it on the second day.",
    title: "A new website for a herb grower,",
    accent: "live on day two",
    intro:
      "Hessen Kräuter grows fresh herbs in Germany all year round. It had a WordPress website and good content. What it needed was a design that did the herbs justice.",
    facts: [
      { label: "Industry", value: "Agriculture" },
      { label: "Location", value: "Melsungen, Germany" },
      { label: "Website", value: "Webflow, German and English" },
      { label: "Time", value: "2 days" },
    ],
    sections: [
      {
        title: "How it fitted into two days",
        points: [
          {
            title: "The content was there",
            text: "We started from the texts and photos of the old website, so nobody had to wait for new ones.",
          },
          {
            title: "One design, approved at once",
            text: "The new homepage was designed in less than a day, and the client said yes to the first version.",
          },
          {
            title: "Built the next day",
            text: "Development in Webflow took less than a day, and the site was live on day two.",
          },
        ],
      },
      {
        title: "What the page does",
        points: [
          {
            title: "Every herb gets an introduction",
            text: "Basil, coriander, mint, parsley, chives and dill each have a few lines on taste and use.",
          },
          {
            title: "German first, English next to it",
            text: "Each language has its own address, so a buyer in Germany and one abroad both land on the right page.",
          },
          {
            title: "One thing to do",
            text: "Every section ends with the same button: get in touch. A kitchen or a retailer doesn’t have to look for it.",
          },
        ],
      },
    ],
    services: ["webflow", "landing"],
  },
];
