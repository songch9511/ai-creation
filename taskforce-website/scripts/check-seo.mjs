import assert from "node:assert/strict";

// Against production, omit CANONICAL_ORIGIN. For a local production build,
// set it to the SITE_URL used at build time.
const origin = new URL(process.argv[2] || "https://www.taskforcelabs.dev").origin;
const canonicalOrigin = new URL(process.env.CANONICAL_ORIGIN || origin).origin;
const paths = ["/en", "/en/privacy", "/ko/privacy", "/en/terms", "/ko/terms"];
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
const attribute = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1] || "");
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) || [];
const meta = (html, name) => attribute(tags(html, "meta").find(tag => attribute(tag, "name") === name || attribute(tag, "property") === name) || "", "content");
const read = async path => {
  const response = await fetch(`${origin}${path}`, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  assert.equal(response.status, 200, `${path}: expected 200, got ${response.status}`);
  return { response, html: await response.text() };
};

const titles = new Set();
const descriptions = new Set();
let socialImage;
for (const path of paths) {
  const { response, html } = await read(path);
  assert.ok(!/noindex|none/i.test(response.headers.get("x-robots-tag") || ""), `${path}: X-Robots-Tag blocks indexing; enable ALLOW_INDEXING and rebuild`);
  assert.match(meta(html, "robots"), /\bindex\b/);
  assert.ok(!/noindex|none/i.test(meta(html, "robots")), `${path}: robots meta blocks indexing`);
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || "");
  const description = meta(html, "description");
  assert.ok(title && description, `${path}: title and description required`);
  assert.ok(!titles.has(title) && !descriptions.has(description), `${path}: duplicate metadata`);
  titles.add(title); descriptions.add(description);
  assert.equal(attribute(tags(html, "link").find(tag => attribute(tag, "rel") === "canonical") || "", "href"), `${canonicalOrigin}${path}`);
  assert.equal(meta(html, "og:url"), `${canonicalOrigin}${path}`);
  assert.equal(meta(html, "og:title"), title);
  assert.equal(meta(html, "twitter:title"), title);
  assert.equal(meta(html, "og:description"), description);
  assert.equal(meta(html, "twitter:description"), description);
  assert.ok(meta(html, "og:image") && meta(html, "twitter:image"), `${path}: social image missing`);
  assert.match(html, new RegExp(`<html[^>]*lang="${path.slice(1, 3)}"`));
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one server-rendered H1 required`);
  if (path === "/en") {
    socialImage = meta(html, "og:image");
    const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(script, "Landing structured data missing");
    const data = JSON.parse(script);
    assert.equal(data["@context"], "https://schema.org");
    const app = data["@graph"].find(item => item["@type"] === "SoftwareApplication");
    assert.equal(app?.name, "Taskforce");
    assert.equal(app.url, `${canonicalOrigin}/en`);
    assert.equal(app.aggregateRating, undefined, "Do not invent ratings");
  }
  console.log(`PASS ${path}: metadata, canonical, social previews, indexability, H1`);
}
const { html: xml } = await read("/sitemap.xml");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]));
assert.deepEqual(urls.sort(), paths.map(path => `${canonicalOrigin}${path}`).sort());
const { html: robots } = await read("/robots.txt");
const general = robots.split(/\n\s*\n/).find(group => /User-Agent: \*/i.test(group));
assert.ok(general?.includes("Allow: /"));
assert.ok(!/^Disallow: \/\s*$/m.test(general), "robots.txt blocks all crawlers");
assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
const api = await fetch(`${origin}/api/connections/status`, { signal: AbortSignal.timeout(20_000) });
assert.match(api.headers.get("x-robots-tag") || "", /noindex/);
for (const [path, target] of [["/", "/en"], ["/ko", "/en"], ["/privacy", "/en/privacy"], ["/terms", "/en/terms"], ["/en/download", "/en"], ["/ko/help", "/en"]]) {
  const response = await fetch(`${origin}${path}`, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  assert.equal(response.status, 308);
  const destination = new URL(response.headers.get("location"), origin);
  // Vercel may add a trailing slash to a wildcard redirect before Next.js
  // normalizes it. Require the same canonical result, not one exact hop.
  assert.equal(destination.pathname.replace(/\/$/, ""), target);
  const final = await fetch(destination, { signal: AbortSignal.timeout(20_000) });
  assert.equal(final.status, 200);
  assert.equal(new URL(final.url).origin, origin);
  assert.equal(new URL(final.url).pathname, target);
}
const imageUrl = new URL(socialImage);
const preview = await fetch(`${origin}${imageUrl.pathname}${imageUrl.search}`, { signal: AbortSignal.timeout(20_000) });
assert.equal(preview.status, 200);
assert.match(preview.headers.get("content-type") || "", /^image\//);
console.log("PASS sitemap, robots.txt, API noindex, legacy redirects, social image");
