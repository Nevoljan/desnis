import type { Service } from "./services";

// JSON-LD for the Desnis brand entity.
//
// Google needs something that ties this host to a *named* thing. Without it the
// domain is an unlabelled server that happens to return HTML, which is roughly
// how it's been treated so far (1 crawl request in 90 days). Structured data
// doesn't cause crawling on its own, but once a crawl lands this is what lets
// Google file the site under a brand rather than as an anonymous page.

const BASE_URL = "https://desnis.com";
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

// "Desnis" is the name because that is what people type. The logo's "DES/NIS"
// reads as two words to a search engine, so it is listed as an alternate, in
// order of preference and ending with the bare domain as Google's docs suggest.
const NAME = "Desnis";
const ALTERNATE_NAMES = ["Desnis Agency", "DES/NIS", "desnis.com"];

const DESCRIPTION =
  "Desnis is a hands-on web agency. We design, build and launch custom websites and iOS apps faster with AI, and help you rank on Google and AI search.";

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

/** JSON-LD for one service page, tied to the Organization above by its @id. */
export function serviceSchema(service: Service) {
  const url = `${BASE_URL}${service.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url,
    // The full Organization is only on the homepage. Name and URL are repeated
    // so this page still says who the provider is when it is read on its own.
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: NAME,
      url: BASE_URL,
    },
  };
}
