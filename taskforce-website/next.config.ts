import type { NextConfig } from "next";
import path from "node:path";
import { isSearchIndexable } from "./src/lib/indexing.ts";

// Pages of the retired Mac product. Their old links go to the new home page.
const retiredPages = "account|beta|login|updates|help";

const config: NextConfig = {
  poweredByHeader: false,
  // This package is deployable on its own; do not trace the private app repository.
  outputFileTracingRoot: path.resolve(process.cwd()),
  turbopack: { root: path.resolve(process.cwd()) },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: true },
      { source: "/download", destination: "/en/download", permanent: true },
      { source: "/pricing", destination: "/en/pricing", permanent: true },
      { source: "/ko/pricing", destination: "/en/pricing", permanent: true },
      { source: "/ko/download", destination: "/en/download", permanent: true },
      // The home page is English only; the legal pages exist in both languages.
      { source: "/ko", destination: "/en", permanent: true },
      // The iPhone and Mac apps link https://taskforcelabs.dev/privacy and /terms.
      { source: "/privacy", destination: "/en/privacy", permanent: true },
      { source: "/terms", destination: "/en/terms", permanent: true },
      { source: `/:page(${retiredPages})/:rest*`, destination: "/en", permanent: true },
      { source: `/:lang(en|ko)/:page(${retiredPages})/:rest*`, destination: "/en", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          ...(!isSearchIndexable()
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};
export default config;
