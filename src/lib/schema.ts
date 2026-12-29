import { club, hourPlans, hourTiers, made, oneTime } from "./pricing";
import type { Service } from "./services";
import { TEAM } from "./team";

// JSON-LD for the Desnis brand entity.
//
// Google needs something that ties this host to a *named* thing. Without it the
// domain is an unlabelled server that happens to return HTML, which is roughly
// how it's been treated so far (1 crawl request in 90 days). Structured data
// doesn't cause crawling on its own, but once a crawl lands this is what lets
// Google file the site under a brand rather than as an anonymous page.

export const BASE_URL = "https://desnis.com";
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

// "Desnis" is the name because that is what people type. The logo's "DES/NIS"
// reads as two words to a search engine, so it is listed as an alternate, in
// order of preference and ending with the bare domain as Google's docs suggest.
const NAME = "Desnis";
const ALTERNATE_NAMES = ["Desnis Agency", "DES/NIS", "desnis.com"];

const DESCRIPTION =
  "Desnis is a hands-on web agency. We design, build and launch custom websites and iOS apps faster with AI, and help you rank on Google and AI search.";

const person = (item: (typeof TEAM)[number]) => ({
  "@type": "Person",
  "@id": `${BASE_URL}/about#${item.slug}`,
  name: item.name,
  jobTitle: item.role,
  image: `${BASE_URL}${item.photo}`,
  url: `${BASE_URL}/about`,
  worksFor: { "@id": ORGANIZATION_ID },
  knowsAbout: item.knowsAbout,
});

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: NAME,
      alternateName: ALTERNATE_NAMES,
      url: BASE_URL,
      description: DESCRIPTION,
      email: "veljko@desnis.com",
      // Same number the WhatsApp link uses, in E.164.
      telephone: "+381640075000",
      logo: {
        "@type": "ImageObject",
        "@id": `${BASE_URL}/#logo`,
        url: `${BASE_URL}/icon.svg`,
        contentUrl: `${BASE_URL}/icon.svg`,
      },
      image: { "@id": `${BASE_URL}/#logo` },
      address: { "@type": "PostalAddress", addressLocality: "Niš", postalCode: "18000", addressCountry: "RS" },
      founder: TEAM.map(person),
      brand: { "@type": "Brand", name: "24MADE", url: made.url },
      // Mirrors the services listed on the homepage.
      knowsAbout: [
        "Web design",
        "Web development",
        "iOS app development",
        "SEO",
        "Answer engine optimization",
        "Social media content",
      ],
      // Where Google corroborates the brand against profiles it already trusts.
      // The LinkedIn company page lists desnis.com as its website, so the two
      // confirm each other. Only *organisation* profiles belong here — personal
      // LinkedIn profiles would be separate Person entities with `worksFor`.
      // Add Instagram / GitHub / directory listings here as they go live.
      sameAs: ["https://www.linkedin.com/company/desnis"],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: NAME,
      alternateName: ALTERNATE_NAMES,
      description: DESCRIPTION,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
  ],
};

// The full Organization is only on the homepage. Name and URL are repeated so a
// page still says who is behind it when it is read on its own.
const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: NAME,
  url: BASE_URL,
};

/** JSON-LD for one service page, tied to the Organization above by its @id. */
export function serviceSchema(service: Service, price?: number) {
  const url = `${BASE_URL}${service.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url,
    provider: ORGANIZATION,
    ...(price && { offers: { "@type": "Offer", price, priceCurrency: "EUR", url } }),
  };
}

/** The team page: who runs the Organization above. */
export function aboutSchema(description: string) {
  const url = `${BASE_URL}/about`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": url,
    url,
    name: `About ${NAME}`,
    description,
    mainEntity: { ...ORGANIZATION, founder: TEAM.map(person) },
  };
}

export type Crumb = { name: string; href: string };

/** The breadcrumb shown on the page, for the path Google prints above a result. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: NAME, href: "" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${BASE_URL}${crumb.href}`,
    })),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  href: string;
  published: string;
  updated: string;
}) {
  const url = `${BASE_URL}${article.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    image: `${BASE_URL}/opengraph-image.jpg`,
    datePublished: article.published,
    dateModified: article.updated,
    author: ORGANIZATION,
    publisher: ORGANIZATION,
    inLanguage: "en",
  };
}

/** Every package with its price, for the pricing page. */
export function pricingSchema(description: string) {
  const url = `${BASE_URL}/pricing`;
  const offer = (name: string, price: number, monthly = false) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "EUR",
    ...(monthly && {
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "EUR",
        unitCode: "MON",
      },
    }),
    url,
  });
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${url}#catalog`,
    name: `${NAME} pricing`,
    description,
    url,
    itemListElement: [
      ...oneTime.flatMap((item) =>
        item.prices.map((price, index) =>
          offer(item.pages.length > 1 ? `${item.name}, ${item.pages[index]}` : item.name, price),
        ),
      ),
      ...hourTiers.map((tier, index) => offer(`Hour Package ${hourPlans[index]}, ${tier.tokens} hours`, tier.price)),
      offer("Desnis Club", club.price, true),
    ],
  };
}
