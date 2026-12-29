// The three services from the homepage's "What we do" section. Shared by the
// "Learn more" links, the service pages, their JSON-LD and the sitemap, so a
// service has one name and one URL everywhere.
export type Service = {
  name: string;
  href: string;
  /** One sentence, shown where another service page links to this one. */
  summary: string;
  /** Meta description and JSON-LD description (about 150 characters). */
  description: string;
};

export const SERVICES = {
  web: {
    name: "Web Design & Development",
    href: "/services/web-design-development",
    summary: "Custom landing pages and multi-page websites, designed and built by one team.",
    description:
      "Desnis designs, builds and launches custom websites: landing pages and multi-page sites that work on every device, are ready for Google and are 100% yours.",
  },
  seo: {
    name: "SEO & AEO",
    href: "/services/seo-aeo",
    summary: "Help Google and AI search find your website, understand it and show it to people.",
    description:
      "SEO helps people find your website on Google. AEO helps AI search quote it. See how both work and how Desnis can help with a new or existing website.",
  },
  social: {
    name: "Social Media & Collateral",
    href: "/services/social-media",
    summary: "Social media content, ad creatives and collateral in the same style as your website.",
    description:
      "Social media content, ad creatives and brand collateral, made by the team that designs and builds your website, so everything looks like one brand.",
  },
} satisfies Record<string, Service>;

export type ServiceKey = keyof typeof SERVICES;
