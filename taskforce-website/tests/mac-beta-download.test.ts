import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  isMacBetaReleaseReady,
  macBetaAssetUrl,
  macBetaRelease,
  macBetaReleaseNotesUrl,
  type MacBetaRelease,
} from "../src/lib/mac-beta-release.ts";
import { linksOf, textOf } from "./support/html.ts";

const { MacBetaDownloadPage } = await import("../src/components/mac-beta-download.tsx");
const route = await import("../src/app/[lang]/download/page.tsx");
const readyRelease: MacBetaRelease = {
  ...macBetaRelease,
  sha256: "ab".repeat(32),
  sizeBytes: 48_234_567,
};
const notFound = (error: unknown) => (error as { digest?: string }).digest === "NEXT_HTTP_ERROR_FALLBACK;404";

test("the installer URL points to the exact native release tag and asset", () => {
  assert.equal(macBetaAssetUrl(),
    "https://github.com/songch9511/taskforce-new/releases/download/v0.1.0-beta.32/Taskforce-0.1.0-32.dmg");
  assert.equal(macBetaReleaseNotesUrl(),
    "https://github.com/songch9511/taskforce-new/releases/tag/v0.1.0-beta.32");
  assert.ok(!macBetaAssetUrl().includes("/latest/"));
  assert.equal(macBetaRelease.version, "0.1.0");
  assert.equal(macBetaRelease.build, "32");
  assert.equal(macBetaRelease.minMacOS, "15.0");
  assert.equal(macBetaRelease.architectures, "Apple silicon and Intel (arm64, x86_64)");
  assert.equal(macBetaRelease.sha256, "5fd409b94778db971060df09a115916a6ef885df2016ed2fc15c9db866e4255c");
  assert.equal(macBetaRelease.sizeBytes, 8_135_822);
  assert.equal(isMacBetaReleaseReady(), true);
  assert.equal(isMacBetaReleaseReady({ ...macBetaRelease, sha256: "", sizeBytes: 0 }), false);
  assert.equal(isMacBetaReleaseReady(readyRelease), true);
  assert.equal(isMacBetaReleaseReady({ ...readyRelease, sha256: "bad" }), false);
  assert.equal(isMacBetaReleaseReady({ ...readyRelease, sizeBytes: 0 }), false);
});

test("the public landing lists beta requirements, verified artifact details, and install steps", () => {
  const html = renderToStaticMarkup(createElement(MacBetaDownloadPage, {
    release: readyRelease,
    contactEmail: "privacy@taskforcelabs.dev",
  }));
  const text = textOf(html);
  for (const phrase of [
    "Taskforce for Mac beta",
    "macOS 15.0+ beta",
    "Apple silicon and Intel (arm64, x86_64)",
    "Google sign-in",
    "iPhone unavailable in this beta",
    "0.1.0 (32) beta",
    "Service connections depend on beta enablement and provider approval.",
    "Google sign-in does not enable Google services.",
    "Sign in with Google.",
    "Open Settings > Connections to check which sources are available to your beta account and connect them.",
    "Press Option–Space to open your tasks.",
    "Settings > About shows the installed version and build.",
    "Drag Taskforce to Applications.",
    "Eject the mounted disk image, then open Taskforce from Applications.",
    "48.2 MB",
    readyRelease.sha256,
  ]) assert.ok(text.includes(phrase), phrase);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  const links = linksOf(html);
  assert.ok(links.some((link) => link.href === macBetaAssetUrl(readyRelease) && link.text === "Download Mac beta"));
  assert.ok(links.some((link) => link.href === macBetaReleaseNotesUrl(readyRelease) && link.text === "GitHub release notes"));
  assert.ok(links.some((link) => link.href === "https://www.taskforcelabs.dev/en/privacy"));
  assert.ok(links.some((link) => link.href === "/en/terms"));
  assert.ok(links.some((link) => link.href === "mailto:privacy@taskforcelabs.dev"));
});

test("an unconfirmed release never renders a direct installer link", () => {
  const html = renderToStaticMarkup(createElement(MacBetaDownloadPage, {
    release: { ...macBetaRelease, sha256: "", sizeBytes: 0 },
    contactEmail: "privacy@taskforcelabs.dev",
  }));
  assert.match(html, /Mac beta download preparing/);
  assert.ok(!linksOf(html).some((link) => link.href === macBetaAssetUrl()));
  assert.equal(textOf(html).split("Shown when the release is confirmed").length - 1, 2);
});

test("the English route renders the real version-pinned installer asset", async () => {
  const element = await route.default({ params: Promise.resolve({ lang: "en" }) });
  const html = renderToStaticMarkup(element);
  assert.ok(linksOf(html).some((link) => link.href === macBetaAssetUrl() && link.text === "Download Mac beta"));
  assert.ok(textOf(html).includes("8.1 MB"));
  assert.ok(textOf(html).includes(macBetaRelease.sha256));
});

test("the landing route has canonical public metadata and rejects non-English routes", async () => {
  const params = (lang: string) => Promise.resolve({ lang });
  const metadata = await route.generateMetadata({ params: params("en") });
  assert.deepEqual(metadata.title, { absolute: "Download Taskforce for Mac beta · Taskforce" });
  assert.equal(metadata.alternates?.canonical, "/en/download");
  assert.match(String(metadata.description), /macOS 15 or later/);
  await assert.rejects(route.generateMetadata({ params: params("ko") }), notFound);
  await assert.rejects(route.default({ params: params("ko") }), notFound);
});
