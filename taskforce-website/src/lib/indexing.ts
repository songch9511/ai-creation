type Env = Record<string, string | undefined>;

/** One policy for HTML, HTTP headers, robots.txt and the sitemap. */
export function isSearchIndexable(env: Env = process.env): boolean {
  if (env.ALLOW_INDEXING !== "true") return false;
  if (env.VERCEL_ENV && env.VERCEL_ENV !== "production") return false;
  // Never publish localhost or a deployment-specific fallback as canonical.
  try {
    const url = new URL(env.SITE_URL ?? "");
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
