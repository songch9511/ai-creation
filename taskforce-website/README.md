# Taskforce website

The public site for Taskforce, including the Mac beta download page for macOS 15+:
<https://www.taskforcelabs.dev>. One English page with no menu, plus the privacy
policy and terms in English and Korean, and a public English Mac beta page.

This is an independent package; it is deliberately not in the native app's npm
workspace. Run commands from this directory. Requires Node 22.12 or newer in the
Node 22 release line.

```sh
npm ci
npm run dev        # http://127.0.0.1:8780/en
npm run typecheck
npm run test
npm run build
```

## What is where

| Route | Source |
|---|---|
| `/en` (home) | `src/components/home.tsx`, copy in `src/lib/site.ts` |
| `/en/download` (Mac beta) | `src/components/mac-beta-download.tsx`, release metadata in `src/lib/mac-beta-release.ts` |
| `/en/privacy`, `/ko/privacy` | `content/legal/privacy.{en,ko}.md` |
| `/en/terms`, `/ko/terms` | `content/legal/terms.{en,ko}.md` |
| Nav and footer | `src/components/site-chrome.tsx` |
| Product components in Proof | `src/components/app-ui.tsx` |
| Styles and colour tokens | `src/styles/site.css` |
| Link preview image | `src/app/[lang]/opengraph-image.tsx` |
| `/api/connections/*` | OAuth broker for the retired Taskforce Mac app (`src/lib/connection-oauth.ts`) |

The design source is Taskforce-new `docs/BRAND.md` ("웹사이트") and the Figma
Website page (file `jDMRGHWMRXeNUILfi11xvf`, page 16:6). Copy in `src/lib/site.ts`
follows BRAND.md word for word; change BRAND.md first. The product shot in
`public/product/` is an export of Figma 17:10 (desktop) and 17:1191 (mobile), and
brand marks are listed in `public/brand/SOURCES.md`.

Redirects (`next.config.ts`): `/` and `/ko` go to `/en`; `/download` and
`/ko/download` go to `/en/download`; `/privacy` and `/terms`
go to `/en/privacy` and `/en/terms` (the iPhone and Mac apps link
`https://taskforcelabs.dev/privacy` and `/terms`). Pages of the retired Mac product
(`pricing`, `account`, `beta`, `login`, `updates`, `help`, with or
without a language prefix) permanently redirect to `/en`, including the retired
app's sign-in and account links (accepted on 2026-09-29).

The site has no analytics, no cookies and no forms (privacy policy, section 10).
The home page must keep the Google API Services User Data Policy disclosure and a
link to the privacy policy; `tests/home.test.ts` checks both. Both Privacy links
use `https://www.taskforcelabs.dev/en/privacy`, the URL on the Google OAuth consent
screen: Google requires the homepage link and the consent screen link to match.

## Legal documents

`Taskforce-new/docs/legal` is the single source of the privacy policy and terms.
`content/legal/` holds copies that the site only renders; never edit them here.
After the source changes, copy it and commit the result with the website:

```sh
npm run sync-legal                      # copy from ../../../Taskforce-new/docs/legal
node scripts/sync-legal.mjs --check     # fail if the copies are out of date
TASKFORCE_LEGAL_DIR=/path/to/Taskforce-new/docs/legal npm run sync-legal
```

Read `Taskforce-new/docs/legal/README.md` before publishing: placeholders such as
`{{effective date}}` and the "Legal review required" boxes are rendered as they
are until they are filled in and removed in the source.

The Markdown renderer (`src/lib/markdown.ts`) supports only what those files use
(headings, paragraphs, nested lists, tables, blockquotes, rules, bold, inline code,
links). It builds React elements, so text is always escaped, and it only links to
https, mailto, in-page anchors and the sibling legal files.

## Configuration and release

See `.env.example`. Configuration is read at build time; redeploy after changing it.

- `src/lib/mac-beta-release.ts`: the immutable, version-pinned GitHub asset URL,
  version, build, file size and SHA-256 used by the Mac beta CTA. Update the
  single release record only after confirming the native release artifact.
- `SITE_URL=https://www.taskforcelabs.dev` and `ALLOW_INDEXING=true` in the Vercel
  Production environment. Preview deployments always stay `noindex`.
- `CONTACT_EMAIL`: the contact address shown in the footer (default `privacy@taskforcelabs.dev`).
- `CONNECTIONS_*`, `*_SOURCE_CLIENT_*`: only for the retired Mac app's broker.

```sh
npx vercel@59.14.0 login
npx vercel@59.14.0 link --yes --project taskforce-website --scope songch9511s-projects
npx vercel@59.14.0 deploy --dry --json
npx vercel@59.14.0 deploy --yes --target preview
```

The Vercel project is connected to GitHub `songch9511/taskforce` with Root
Directory `apps/website`: every push to `main` deploys Production and other branches
get a Preview. Ship website changes by merging a PR into `main`; a CLI production
deploy is replaced by the next push to `main`. Always deploy from `apps/website`,
never the repository root. `.vercelignore`
excludes local environment files, credentials, test output and dependencies.
After a production deploy, `node scripts/check-seo.mjs` checks metadata, the
sitemap, robots.txt, redirects and the link preview image.
