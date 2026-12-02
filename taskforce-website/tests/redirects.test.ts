import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import nextConfig from "../next.config.ts";

// Next.js matches redirect sources with its bundled path-to-regexp.
const require = createRequire(import.meta.url);
const { match, compile } = require("next/dist/compiled/path-to-regexp") as {
  match: (path: string) => (input: string) => false | { params: Record<string, string | string[]> };
  compile: (path: string) => (params: object) => string;
};

async function redirectFor(pathname: string) {
  for (const rule of await nextConfig.redirects!()) {
    const found = match(rule.source)(pathname);
    if (found) return { destination: compile(rule.destination)(found.params), permanent: rule.permanent };
  }
  return null;
}

test("the privacy URL on the Google consent screen and the bare legal paths resolve", async () => {
  assert.deepEqual(await redirectFor("/privacy"), { destination: "/en/privacy", permanent: true });
  assert.deepEqual(await redirectFor("/terms"), { destination: "/en/terms", permanent: true });
  assert.deepEqual(await redirectFor("/"), { destination: "/en", permanent: true });
  assert.deepEqual(await redirectFor("/ko"), { destination: "/en", permanent: true });
});

test("legal pages in both languages and the home page are served, not redirected", async () => {
  for (const path of ["/en", "/en/pricing", "/en/download", "/en/privacy", "/ko/privacy", "/en/terms", "/ko/terms"]) {
    assert.equal(await redirectFor(path), null, path);
  }
});

test("retired Mac product pages permanently redirect to the home page", async () => {
  for (const page of ["account", "beta", "login", "updates", "help"]) {
    for (const path of [`/${page}`, `/en/${page}`, `/ko/${page}`, `/en/${page}/anything`]) {
      assert.deepEqual(await redirectFor(path), { destination: "/en", permanent: true }, path);
    }
  }
});

test("pricing aliases reach the active pricing page", async () => {
  assert.deepEqual(await redirectFor("/pricing"), { destination: "/en/pricing", permanent: true });
  assert.deepEqual(await redirectFor("/ko/pricing"), { destination: "/en/pricing", permanent: true });
});

test("the public Mac beta download links resolve to its landing page", async () => {
  assert.deepEqual(await redirectFor("/download"), { destination: "/en/download", permanent: true });
  assert.deepEqual(await redirectFor("/ko/download"), { destination: "/en/download", permanent: true });
});

test("the old Mac app's source-connection broker is not redirected", async () => {
  for (const path of ["/api/connections/status", "/api/connections/callback"]) {
    assert.equal(await redirectFor(path), null, path);
  }
});
