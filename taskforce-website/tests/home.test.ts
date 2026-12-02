import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { linksOf, textOf } from "./support/html.ts";
import { macBetaAssetUrl, macBetaRelease } from "../src/lib/mac-beta-release.ts";

// Components are .tsx; tests/support/register.mjs makes them importable here.
const { HomePage } = await import("../src/components/home.tsx");
const { SiteHeader, SiteFooter } = await import("../src/components/site-chrome.tsx");

const releaseAsset = macBetaAssetUrl({ ...macBetaRelease, sha256: "ab".repeat(32), sizeBytes: 50_000_000 });
// What the layout and home page render together.
const page = (downloadUrl: string | null = releaseAsset) => renderToStaticMarkup(
  createElement("body", null,
    createElement(SiteHeader, { downloadUrl }),
    createElement(HomePage, { downloadUrl }),
    createElement(SiteFooter, { contactEmail: "privacy@taskforcelabs.dev" })),
);

test("the home page carries the Google Limited Use disclosure with the policy link", () => {
  const html = page();
  assert.ok(textOf(html).includes(
    "Taskforce's use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
  ));
  assert.ok(linksOf(html).some((link) =>
    link.href === "https://developers.google.com/terms/api-services-user-data-policy" &&
    link.text === "Google API Services User Data Policy"));
});

test("the home page links the privacy policy at the URL on the Google consent screen", () => {
  const policy = linksOf(page()).filter((link) => link.href === "https://www.taskforcelabs.dev/en/privacy");
  assert.deepEqual(policy.map((link) => link.text), ["Privacy policy", "Privacy"], "privacy section, footer");
  // The nav's Privacy is an anchor into the page's Privacy section.
  assert.ok(linksOf(page()).some((link) => link.text === "Privacy" && link.href === "/en#privacy"));
  assert.match(page(), /<section id="privacy"/);
});

test("the home page says what the app does, with the BRAND.md copy and proof", () => {
  const text = textOf(page());
  for (const line of [
    "Never miss what you promised.",
    "The Real AI Manager for founders and consultants in back-to-back meetings. Taskforce finds what you committed to in your meeting notes, Slack, and email, then organizes and tracks it for you.",
    "Connect Notion, Google, and Slack. Taskforce reads each new meeting note, message, and email, and adds only what you said you'd do.",
    "A to-do list that keeps itself.",
    "Every task shows the line it came from.",
    "Changes update the task. No duplicates.",
    "Asks only when it isn’t sure.",
    "Every promise, wherever you made it.",
    "Mac beta, with an iPhone preview.",
    "⌥ Space opens it over any app.",
    "The iPhone app is not available in this beta.",
    "macOS 15+ beta",
    "Google sign-in",
    "iPhone unavailable in this beta",
    "Service connections depend on beta enablement and provider approval.",
    "Google sign-in does not enable Google services.",
    "Where your data goes.",
    "AI calls go only to providers that keep no data.",
    "Your data is stored in Sydney.",
    "Account deletion clears app data after subscription cancellation.",
    "This website has no analytics and no cookies.",
    "Start with your next meeting.",
    "© 2026 Taskforce Labs",
  ]) assert.ok(text.includes(line), line);
  assert.equal((page().match(/<h1\b/g) ?? []).length, 1);
});

test("every primary CTA opens the version-pinned GitHub installer", () => {
  const html = page();
  const cta = linksOf(html).filter((link) => link.text === "Download Mac beta");
  assert.deepEqual(cta.map((link) => link.href), [releaseAsset, releaseAsset, releaseAsset], "nav, hero, final CTA");
  assert.doesNotMatch(html, /<form\b|<input\b|<script\b/);
  const hero = html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.ok(textOf(hero).includes(`v${macBetaRelease.version} · Build ${macBetaRelease.build}`));
  assert.doesNotMatch(hero, /macOS 15\+ beta|Google sign-in|iPhone unavailable|Beta details and installation/);
  assert.match(html, /rel="noopener noreferrer"/);
  // The footer shows the contact address itself, not a bare "Contact" mail link.
  assert.ok(linksOf(html).some((link) =>
    link.text === "privacy@taskforcelabs.dev" && link.href === "mailto:privacy@taskforcelabs.dev"));
  assert.ok(!linksOf(html).some((link) => link.text === "Contact"));
  assert.ok(linksOf(html).some((link) => link.text === "Terms" && link.href === "/en/terms"));
});

test("without confirmed release metadata every CTA is a status label, not a link", () => {
  const html = page(null);
  assert.equal(linksOf(html).filter((link) => link.text === "Download Mac beta").length, 0);
  assert.ok(!textOf(html).includes("Download Mac beta"));
  assert.equal((html.match(/button-soon/g) ?? []).length, 3);
  assert.doesNotMatch(html, /class="release-version"/);
  assert.ok(!linksOf(html).some((link) => link.text === "Mac beta download preparing"));
});
