import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archivedVersion, archivedVersions, legalLabels } from "@/lib/legal";
import { isLocale, locales } from "@/lib/locale";
import { LegalDocument } from "@/components/legal-document";

// Replaced terms versions stay readable (same as the privacy policy archive).
// Not in the sitemap and not indexed: the current version at /{lang}/terms is the canonical page.
type Props = { params: Promise<{ lang: string; version: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => archivedVersions.terms.map(({ version }) => ({ lang, version })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, version } = await params;
  const archived = archivedVersion("terms", version);
  if (!isLocale(lang) || !archived) notFound();
  return {
    title: { absolute: `${legalLabels[lang].terms} (${archived.label[lang]}) · Taskforce` },
    alternates: { canonical: `/${lang}/terms/${version}` },
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { lang, version } = await params;
  if (!isLocale(lang) || !archivedVersion("terms", version)) notFound();
  return <LegalDocument name="terms" lang={lang} version={version} />;
}
