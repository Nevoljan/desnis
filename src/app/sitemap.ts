import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { INSIGHTS } from "@/lib/insights";
import { SERVICES } from "@/lib/services";

// The apex (desnis.com) is the canonical host — www 308-redirects to it, so the
// sitemap must list apex URLs (same host it's served from, no redirects).
const BASE_URL = "https://desnis.com";

// Real per-page dates, bumped by hand when a page's content actually changes.
// Deliberately NOT `new Date()`: that stamps every page with the build time, so
// each deploy claims every page changed. Google spots sitemaps whose lastmod
// is always "now" and stops trusting the field altogether.
//
// /world-cup is intentionally absent — it's `hidden lg:block`, so under
// mobile-first indexing it would be crawled as a near-empty page.
const LAST_MODIFIED = {
  home: "2026-12-29",
  services: "2026-12-29",
  work: "2026-12-29",
  pricing: "2026-12-29",
  energy: "2026-12-29",
  about: "2026-12-29",
  izradaSajta: "2026-12-29",
  contact: "2026-12-29",
  privacy: "2026-06-24",
  terms: "2026-06-24",
} as const;

function page(path: string, lastModified: string, priority: number) {
  return { url: `${BASE_URL}${path}`, lastModified, changeFrequency: "monthly" as const, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    page("/services", LAST_MODIFIED.services, 0.9),
    ...Object.values(SERVICES).map(({ href }) => page(href, LAST_MODIFIED.services, 0.9)),
    page("/pricing", LAST_MODIFIED.pricing, 0.9),
    page("/work", LAST_MODIFIED.work, 0.9),
    ...CASE_STUDIES.map(({ slug }) => page(`/work/${slug}`, LAST_MODIFIED.work, 0.7)),
    page("/about", LAST_MODIFIED.about, 0.8),
    page("/industries/energy", LAST_MODIFIED.energy, 0.8),
    page("/izrada-sajta-nis", LAST_MODIFIED.izradaSajta, 0.8),
    page("/insights", Object.values(INSIGHTS).map((item) => item.updated).sort().at(-1)!, 0.6),
    ...Object.values(INSIGHTS).map((item) => page(item.href, item.updated, 0.6)),
    {
      url: `${BASE_URL}/contact`,
      lastModified: LAST_MODIFIED.contact,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: LAST_MODIFIED.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: LAST_MODIFIED.terms,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
