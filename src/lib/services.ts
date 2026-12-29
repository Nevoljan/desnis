// Every service Desnis sells. Shared by the homepage's "What we do" section, the
// service pages, their JSON-LD, the footer and the sitemap, so a service has one
// name and one URL everywhere.
export type ServiceKey = "web" | "landing" | "webflow" | "seo" | "social" | "ios";

export type Service = {
  name: string;
  href: string;
  /** One sentence, shown where another page links to this one. */
  summary: string;
  /** Meta description and JSON-LD description (about 150 characters). */
  description: string;
  /** The two services linked at the bottom of this one's page. */
  related: [ServiceKey, ServiceKey];
};

export const SERVICES: Record<ServiceKey, Service> = {
  web: {
    name: "Web Design & Development",
    href: "/services/web-design-development",
    summary: "Custom landing pages and multi-page websites, designed and built by one team.",
    description:
      "Desnis designs, builds and launches custom websites: landing pages and multi-page sites that work on every device, are ready for Google and are 100% yours.",
    related: ["seo", "webflow"],
  },
  landing: {
    name: "Landing Page Design",
    href: "/services/landing-pages",
    summary: "One custom page with one job: turning visitors into clients.",
    description:
      "A custom landing page for €2000: designed for your brand, built for phones and computers, with lead forms and search setup. See what is included.",
    related: ["web", "seo"],
  },
  webflow: {
    name: "Webflow Development",
    href: "/services/webflow",
    summary: "New Webflow websites, moves from WordPress and work on the site you have.",
    description:
      "Desnis builds Webflow websites, moves old ones from WordPress and turns Figma files into live sites. See projects, timelines and prices.",
    related: ["web", "landing"],
  },
  seo: {
    name: "SEO & AEO",
    href: "/services/seo-aeo",
    summary: "Help Google and AI search find your website, understand it and show it to people.",
    description:
      "SEO helps people find your website on Google. AEO helps AI search quote it. See how both work and how Desnis can help with a new or existing website.",
    related: ["web", "social"],
  },
  social: {
    name: "Social Media & Collateral",
    href: "/services/social-media",
    summary: "Social media content, ad creatives and collateral in the same style as your website.",
    description:
      "Social media content, ad creatives and brand collateral, made by the team that designs and builds your website, so everything looks like one brand.",
    related: ["web", "seo"],
  },
  ios: {
    name: "iOS App Development",
    href: "/services/ios-apps",
    summary: "iPhone apps designed, built and launched end to end.",
    description:
      "Desnis designs, builds and launches iPhone apps end to end. Outliers, a members app with chat, events and payments, took 30 days. See how it works.",
    related: ["web", "social"],
  },
};
