import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";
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
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/guides/${a.slug}`,
      lastModified: new Date(a.published),
    })),
  ];
}
