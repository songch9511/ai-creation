import { isSearchIndexable } from "./indexing.ts";
type Env = Record<string, string | undefined>;

function httpsUrl(value: string | undefined, name: string): string | null {
  if (!value?.trim()) return null;
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error(`${name} must be a valid HTTPS URL`);
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error(`${name} must be an HTTPS URL without credentials`);
  }
  return url.href;
}

export function getSiteConfig(env: Env = process.env) {
  const siteUrl =
    httpsUrl(env.SITE_URL, "SITE_URL") ??
    (env.VERCEL_URL
      ? httpsUrl(`https://${env.VERCEL_URL}`, "VERCEL_URL")!
      : "http://localhost:8780/");
  // The only confirmed address (docs/BRAND.md). Change it when a support alias exists.
  const contactEmail = env.CONTACT_EMAIL?.trim() || "privacy@taskforcelabs.dev";
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(contactEmail)) {
    throw new Error("CONTACT_EMAIL must be a valid email address");
  }
  return {
    siteUrl: new URL(siteUrl).origin,
    contactEmail,
    indexable: isSearchIndexable(env),
  };
}

export type SiteConfig = ReturnType<typeof getSiteConfig>;
