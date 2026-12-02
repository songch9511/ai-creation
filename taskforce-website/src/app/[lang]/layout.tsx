import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/lib/locale";
import { getSiteConfig } from "@/lib/config";
import { landingTitle, landingDescription } from "@/lib/seo";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { macBetaDownloadUrl } from "@/lib/mac-beta-release";
// Self-hosted brand fonts (no request to Google from the browser).
import "@fontsource/ibm-plex-sans-kr/400.css";
import "@fontsource/ibm-plex-sans-kr/500.css";
import "@fontsource/ibm-plex-sans-kr/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@/styles/site.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const config = getSiteConfig();
  return {
    metadataBase: new URL(config.siteUrl),
    title: { default: landingTitle, template: "%s · Taskforce" },
    description: landingDescription,
    applicationName: "Taskforce",
    robots: { index: config.indexable, follow: config.indexable },
    icons: { icon: "/icon.svg" },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

// No analytics, no cookies (privacy policy, section 10).
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const config = getSiteConfig();
  return (
    <html lang={lang}>
      <body>
        <SiteHeader downloadUrl={macBetaDownloadUrl} />
        {children}
        <SiteFooter contactEmail={config.contactEmail} />
      </body>
    </html>
  );
}
