import { test } from "node:test";
import assert from "node:assert/strict";
import { isSearchIndexable } from "../src/lib/indexing.ts";
import { serializeStructuredData } from "../src/lib/seo.ts";
import sitemap from "../src/app/sitemap.ts";
import robots from "../src/app/robots.ts";
import nextConfig from "../next.config.ts";

test("indexing needs explicit consent, a canonical origin, and a non-preview deployment", () => {
  const env = { SITE_URL: "https://example.com", ALLOW_INDEXING: "true", VERCEL_ENV: "production" };
  assert.equal(isSearchIndexable(env), true);
  for (const override of [
    { ALLOW_INDEXING: "false" }, { ALLOW_INDEXING: undefined },
    { VERCEL_ENV: "preview" }, { VERCEL_ENV: "development" },
    { SITE_URL: "" }, { SITE_URL: "http://localhost:8780" },
    { SITE_URL: "https://user:secret@example.com" },
  ]) assert.equal(isSearchIndexable({ ...env, ...override }), false);
});

test("public routes, crawler rules and HTTP headers agree in production and preview", async () => {
  const previous = { ...process.env };
  try {
    process.env.SITE_URL = "https://example.com";
    process.env.ALLOW_INDEXING = "true";
    process.env.VERCEL_ENV = "production";
    assert.deepEqual(sitemap().map(entry => entry.url).sort(), [
      "/en", "/en/download", "/en/pricing", "/en/privacy", "/ko/privacy", "/en/terms", "/ko/terms",
    ].map(path => `https://example.com${path}`).sort());
    assert.equal(robots().sitemap, "https://example.com/sitemap.xml");
    assert.deepEqual((robots().rules as unknown[])[0], { userAgent: "*", allow: "/", disallow: "/api/" });
    const headers = await nextConfig.headers!();
    assert.equal(headers[0].headers.some(header => header.key === "X-Robots-Tag"), false);
    assert.deepEqual(headers.find(rule => rule.source === "/api/:path*")?.headers, [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ]);
    process.env.VERCEL_ENV = "preview";
    assert.deepEqual(sitemap(), []);
    assert.deepEqual(robots().rules, [{ userAgent: "*", disallow: "/" }]);
    assert.ok((await nextConfig.headers!())[0].headers.some(header => header.key === "X-Robots-Tag" && header.value.includes("noindex")));
  } finally { process.env = previous; }
});

test("structured data cannot close its script element", () => {
  const payload = { description: '</script><script>alert("x")</script>' };
  const serialized = serializeStructuredData(payload);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), payload);
});
