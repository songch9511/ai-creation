# Taskforce search setup

## Current pages (2026-09-27 site replacement)

The site was replaced for the new Taskforce product. The public, indexable pages are:

- `/en` — home (English only)
- `/en/download` — Mac beta for macOS 15+ (Google sign-in; no iPhone app in this beta)
- `/en/privacy`, `/ko/privacy` — privacy policy
- `/en/terms`, `/ko/terms` — beta terms of use

The retired Mac-product pages (`/en/pricing`, `/en/updates`, `/en/help`,
`/en/account`, `/en/login`, `/en/beta`) were removed and permanently redirect to
`/en`. `/download` and `/ko/download` redirect to `/en/download`; `/privacy` and
`/terms` redirect to the English legal pages; `/` and `/ko` redirect to `/en`.

## Policy

- Separate titles, descriptions, canonical URLs and Open Graph/Twitter metadata
  per page (`src/lib/seo.ts`). The legal pages declare their other language with
  `hreflang` alternates. Titles use the "AI 프로젝트 매니저" name tag
  (Taskforce-new `docs/BRAND.md`); "Real AI Manager" stays on the page itself,
  next to its proof, and never in metadata or the link preview.
- Homepage WebSite, WebPage and SoftwareApplication JSON-LD, based on visible
  product facts, with the current downloadable platform set to macOS 15+.
  No invented reviews, ratings, sales offers or rich-result promises.
- One indexing policy shared by HTTP headers, page metadata, robots and sitemap.
  It requires `ALLOW_INDEXING=true`, a configured HTTPS `SITE_URL`, and a
  non-preview environment. Preview/development deployments remain blocked.
- The sitemap lists only the six pages above. No synthetic modification dates.
- API routes carry a `noindex` response header and are disallowed in robots.txt.
- Optional Google and Bing ownership-verification meta tokens.

## Production activation

Set these in the Vercel **Production** environment, then rebuild/redeploy the
reviewed website source:

```dotenv
SITE_URL=https://www.taskforcelabs.dev
ALLOW_INDEXING=true
```

For HTML-tag verification, set `GOOGLE_SITE_VERIFICATION` and/or
`BING_SITE_VERIFICATION` to the public token issued for this exact property.
DNS verification is an alternative and does not require these variables.
Never use an API key or account credential as a verification token.

Run the read-only response checks after deployment:

```sh
node scripts/check-seo.mjs https://www.taskforcelabs.dev
```

For a local production build made with the canonical production `SITE_URL`:

```sh
CANONICAL_ORIGIN=https://www.taskforcelabs.dev node scripts/check-seo.mjs http://127.0.0.1:8781
```

After verifying ownership in Google Search Console, submit
`https://www.taskforcelabs.dev/sitemap.xml` and inspect `/en` to request indexing.
Search Console access, sitemap submission, ranking and indexing are not
established by a passing local build.

## History

- 2026-09-16: indexing enabled for the Mac-product site through
  [PR #9](https://github.com/songch9511/taskforce/pull/9) (commit `04321c6`).
- 2026-09-27: site replaced for the new product; page list above.

## References

- [Google: noindex and crawler access](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google: sitemap requirements](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: software application structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- [Next.js: metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
