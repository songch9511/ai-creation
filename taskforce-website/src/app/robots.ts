import type { MetadataRoute } from "next";
import { getSiteConfig } from "../lib/config.ts";

export default function robots(): MetadataRoute.Robots {
  const config = getSiteConfig();
  return {
    rules: [
      {
        userAgent: "*",
        ...(config.indexable ? { allow: "/", disallow: "/api/" } : { disallow: "/" }),
      },
      // Link previews are independent of search indexing. Keep previews blocked
      // outside production, and keep API routes out of the crawl scope.
      ...(process.env.VERCEL_ENV === "production"
        ? [{ userAgent: "Twitterbot", allow: "/", disallow: ["/api/"] }]
        : []),
    ],
    ...(config.indexable ? { sitemap: `${config.siteUrl}/sitemap.xml` } : {}),
  };
}
