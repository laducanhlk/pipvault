import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";
import { PAIR_CALCULATORS } from "@/content/calculators";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/compounding-calculator",
    "/risk-reward-calculator",
    "/journal",
    "/prop-tracker",
    "/guides",
    "/pricing",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
    "/disclaimer",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
    })),
    ...PAIR_CALCULATORS.map((p) => ({
      url: `${SITE_URL}/calculators/${p.slug}`,
      lastModified: now,
    })),
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/guides/${a.slug}`,
      lastModified: new Date(a.published),
    })),
  ];
}
