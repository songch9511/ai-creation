import { test } from "node:test";
import assert from "node:assert/strict";
import { getSiteConfig } from "../src/lib/config.ts";

test("unconfigured site uses the confirmed contact address", () => {
  const config = getSiteConfig({});
  assert.equal(config.contactEmail, "privacy@taskforcelabs.dev");
  assert.equal(config.indexable, false);
});

test("preview cannot be indexed even when production indexing is enabled", () => {
  assert.equal(
    getSiteConfig({ VERCEL_ENV: "preview", ALLOW_INDEXING: "true" }).indexable,
    false,
  );
  assert.equal(
    getSiteConfig({ VERCEL_ENV: "production", ALLOW_INDEXING: "true", SITE_URL: "https://example.com" })
      .indexable,
    true,
  );
});

test("deployment URLs are usable without a purchased domain", () => {
  assert.equal(
    getSiteConfig({ VERCEL_URL: "example.vercel.app" }).siteUrl,
    "https://example.vercel.app",
  );
  assert.equal(
    getSiteConfig({
      SITE_URL: "https://example.com/path",
      VERCEL_URL: "example.vercel.app",
    }).siteUrl,
    "https://example.com",
  );
});

test("a malformed contact address fails the build", () => {
  assert.throws(() => getSiteConfig({ CONTACT_EMAIL: "not an email" }));
  assert.equal(getSiteConfig({ CONTACT_EMAIL: "support@example.com" }).contactEmail, "support@example.com");
});
