import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { parseMarkdown, renderMarkdown, resolveHref } from "../src/lib/markdown.ts";
import { archivedVersions, readArchivedLegalDocument, readLegalDocument } from "../src/lib/legal.ts";
import { linksOf, textOf } from "./support/html.ts";

const render = (source: string) => renderToStaticMarkup(createElement("div", null, renderMarkdown(source)));
const limitedUse =
  "Taskforce's use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.";

test("every published legal document renders with one title, sections and tables, ready to publish", () => {
  const titles = {
    "privacy.en": "Privacy Policy", "privacy.ko": "개인정보 처리방침",
    "terms.en": "Terms of Use (Beta)", "terms.ko": "이용약관 (베타)",
  };
  for (const [key, title] of Object.entries(titles)) {
    const [name, lang] = key.split(".") as ["privacy" | "terms", "en" | "ko"];
    const source = readLegalDocument(name, lang);
    const html = render(source);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, key);
    assert.match(html, new RegExp(`<h1>${title.replace(/[()]/g, "\\$&")}</h1>`), key);
    assert.ok((html.match(/<h2\b/g) ?? []).length >= 10, `${key}: sections`);
    // Publishing rule (Taskforce-new docs/legal/README.md): no {{…}} placeholder
    // and no "Legal review required" box may reach the site.
    assert.doesNotMatch(textOf(html), /\{\{|\}\}/, `${key}: unfilled placeholder`);
    assert.doesNotMatch(textOf(html), /Legal review required|법률 검토 필요/i, `${key}: legal review box`);
    assert.match(textOf(html), lang === "en" ? /Effective date: \d{4}-\d{2}-\d{2}/ : /시행일: \d{4}-\d{2}-\d{2}/, `${key}: effective date`);
    // No Markdown syntax leaks into the page.
    assert.doesNotMatch(textOf(html), /\*\*|\]\(|^#+ /m, key);
    if (name === "privacy") assert.ok((html.match(/<table>/g) ?? []).length >= 5, `${key}: tables`);
  }
});

test("the English privacy policy carries the Google Limited Use disclosure with its link", () => {
  const html = render(readLegalDocument("privacy", "en"));
  assert.ok(textOf(html).includes(limitedUse));
  assert.ok(linksOf(html).some((link) =>
    link.href === "https://developers.google.com/terms/api-services-user-data-policy" &&
    link.text === "Google API Services User Data Policy"));
});

test("links between the legal documents point at the website routes", () => {
  const en = linksOf(render(readLegalDocument("privacy", "en")));
  assert.ok(en.some((link) => link.href === "/ko/privacy" && link.text === "개인정보 처리방침"));
  const ko = linksOf(render(readLegalDocument("terms", "ko")));
  assert.ok(ko.some((link) => link.href === "/en/terms"));
  assert.ok(ko.some((link) => link.href === "/ko/privacy"));
  assert.ok(linksOf(render(readLegalDocument("terms", "en"))).some((link) => link.href === "/en/privacy"));
});

test("lists nest, ordered lists keep their numbers, and table cells keep inline formatting", () => {
  const blocks = parseMarkdown([
    "1. First", "2. Second:", "   - nested a", "   - nested b", "3. Third",
    "", "| A | B |", "|---|---|", "| **bold** | `code` |",
    "", "> **Box**", ">", "> - item",
  ].join("\n"));
  assert.equal(blocks[0].type, "list");
  const html = render([
    "- **Technical:**", "  - TLS", "  - RLS", "- Continued", "  on the next line",
    "", "2. starts at two",
  ].join("\n"));
  assert.match(html, /<li><strong>Technical:<\/strong><ul><li>TLS<\/li><li>RLS<\/li><\/ul><\/li>/);
  assert.match(html, /<li>Continued\non the next line<\/li>/);
  assert.match(html, /<ol start="2">/);
  const table = render("| A | B |\n|---|---|\n| **bold** | `code` |");
  assert.match(table, /<td><strong>bold<\/strong><\/td><td><code>code<\/code><\/td>/);
  const quote = render("> **Box**\n>\n> - item");
  assert.match(quote, /<blockquote><p><strong>Box<\/strong><\/p><ul><li>item<\/li><\/ul><\/blockquote>/);
});

test("raw HTML stays text and unsafe link targets are not rendered as links", () => {
  const html = render('<script>alert(1)</script> [x](javascript:alert(1)) [y](http://example.com) [z](https://example.com/a)');
  assert.doesNotMatch(html, /<script/);
  assert.match(html, /&lt;script&gt;/);
  assert.deepEqual(linksOf(html).map((link) => link.href), ["https://example.com/a"]);
  assert.equal(resolveHref("javascript:alert(1)"), null);
  assert.equal(resolveHref("mailto:privacy@taskforcelabs.dev"), "mailto:privacy@taskforcelabs.dev");
  assert.equal(resolveHref("privacy.ko.md#15"), "/ko/privacy#15");
  assert.equal(resolveHref("../go-live/runbook.md"), null);
});

test("replaced privacy policy versions stay readable and the current policy links to them (section 17)", () => {
  for (const lang of ["en", "ko"] as const) {
    const current = render(readLegalDocument("privacy", lang));
    for (const { version, label } of archivedVersions.privacy) {
      // The change history links each previous version
      assert.ok(linksOf(current).some((link) => link.href === `https://www.taskforcelabs.dev/${lang}/privacy/${version}`), `${lang}: link to ${version}`);
      const archived = render(readArchivedLegalDocument("privacy", lang, version));
      assert.equal((archived.match(/<h1\b/g) ?? []).length, 1, `${lang} ${version}`);
      assert.match(textOf(archived), lang === "en" ? new RegExp(`Version: ${label.en}`) : new RegExp(`버전: ${label.ko}`), `${lang} ${version}: version line`);
    }
  }
  assert.throws(() => readArchivedLegalDocument("privacy", "en", "beta-0.9"));
});

test("replaced terms versions stay readable and the current terms carry a later effective date", () => {
  for (const lang of ["en", "ko"] as const) {
    const effective = (source: string) =>
      new RegExp(lang === "en" ? "Effective date: (\\d{4}-\\d{2}-\\d{2})" : "시행일: (\\d{4}-\\d{2}-\\d{2})").exec(textOf(render(source)))?.[1];
    const current = effective(readLegalDocument("terms", lang));
    assert.ok(current, `${lang}: current effective date`);
    for (const { version } of archivedVersions.terms) {
      const source = readArchivedLegalDocument("terms", lang, version);
      const html = render(source);
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${lang} ${version}`);
      assert.doesNotMatch(textOf(html), /\{\{|\}\}/, `${lang} ${version}: unfilled placeholder`);
      // The archive file name is the version, and the version is the date the archived terms took effect.
      assert.equal(effective(source), version, `${lang} ${version}: effective date`);
      assert.ok(current > version, `${lang}: current terms (${current}) are newer than ${version}`);
    }
  }
  assert.throws(() => readArchivedLegalDocument("terms", "en", "2026-01-01"));
  assert.throws(() => readArchivedLegalDocument("terms", "ko", "beta-1.0"));
});

test("/{lang}/terms/{version} serves archived terms without indexing and returns 404 for anything else", async () => {
  const route = await import("../src/app/[lang]/terms/[version]/page.tsx");
  assert.equal(route.dynamicParams, false);
  assert.deepEqual(route.generateStaticParams(), [
    ...["en", "ko"].flatMap((lang) => archivedVersions.terms.map(({ version }) => ({ lang, version }))),
  ]);
  const notFound = (error: unknown) => (error as { digest?: string }).digest === "NEXT_HTTP_ERROR_FALLBACK;404";
  for (const { version, label } of archivedVersions.terms) {
    for (const lang of ["en", "ko"] as const) {
      const params = Promise.resolve({ lang, version });
      const html = renderToStaticMarkup(await route.default({ params }));
      assert.match(textOf(html), lang === "en" ? new RegExp(`Previous version \\(${label.en}\\)`) : new RegExp(`이전 버전 \\(${label.ko}\\)`));
      assert.ok(linksOf(html).some((link) => link.href === `/${lang}/terms` && link.text === (lang === "en" ? "Current version" : "현재 버전")));
      assert.ok(linksOf(html).some((link) => link.href === `/${lang === "en" ? "ko" : "en"}/terms/${version}`), `${lang}: language switch keeps the version`);
      const metadata = await route.generateMetadata({ params });
      assert.deepEqual(metadata.robots, { index: false, follow: true });
      assert.equal(metadata.alternates?.canonical, `/${lang}/terms/${version}`);
    }
  }
  for (const [lang, version] of [["en", "2026-01-01"], ["ko", "beta-1.0"], ["fr", "2026-09-29"]]) {
    const params = Promise.resolve({ lang, version });
    await assert.rejects(route.default({ params }), notFound, `${lang}/${version}`);
    await assert.rejects(route.generateMetadata({ params }), notFound, `${lang}/${version}: metadata`);
  }
});
