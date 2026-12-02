import { test } from "node:test";
import assert from "node:assert/strict";
import robots from "../src/app/robots.ts";

test("production link previews work independently of search indexing", () => {
  const previous = { ...process.env };
  try {
    process.env.VERCEL_ENV = "production";
    process.env.ALLOW_INDEXING = "false";
    const result = robots();
    assert.deepEqual(result.rules, [
      { userAgent: "*", disallow: "/" },
      { userAgent: "Twitterbot", allow: "/", disallow: ["/api/"] },
    ]);
    assert.equal(result.sitemap, undefined);
  } finally {
    process.env = previous;
  }
});

test("preview and local environments do not opt into Twitterbot crawling", () => {
  const previous = { ...process.env };
  try {
    for (const deployment of ["preview", "development", undefined]) {
      if (deployment) process.env.VERCEL_ENV = deployment;
      else delete process.env.VERCEL_ENV;
      process.env.ALLOW_INDEXING = "false";
      assert.deepEqual(robots().rules, [{ userAgent: "*", disallow: "/" }]);
    }
    process.env.VERCEL_ENV = "preview";
    process.env.ALLOW_INDEXING = "true";
    assert.deepEqual(robots().rules, [{ userAgent: "*", disallow: "/" }]);
  } finally {
    process.env = previous;
  }
});
