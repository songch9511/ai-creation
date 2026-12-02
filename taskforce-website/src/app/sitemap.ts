import type { MetadataRoute } from "next";
import { getSiteConfig } from "../lib/config.ts";
import { publicPages } from "../lib/seo.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getSiteConfig();
  if (!config.indexable) return [];
  return Object.keys(publicPages).map((path) => ({
    url: `${config.siteUrl}${path}`,
  }));
}
