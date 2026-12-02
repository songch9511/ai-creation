import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archivedVersion, archivedVersions, legalLabels } from "@/lib/legal";
import { isLocale, locales } from "@/lib/locale";
import { LegalDocument } from "@/components/legal-document";

// Replaced privacy policy versions (policy section 17: previous versions stay readable).
// Not in the sitemap and not indexed: the current version at /{lang}/privacy is the canonical page.
type Props = { params: Promise<{ lang: string; version: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => archivedVersions.privacy.map(({ version }) => ({ lang, version })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, version } = await params;
  const archived = archivedVersion("privacy", version);
  if (!isLocale(lang) || !archived) notFound();
  return {
    title: { absolute: `${legalLabels[lang].privacy} (${archived.label[lang]}) · Taskforce` },
    alternates: { canonical: `/${lang}/privacy/${version}` },
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { lang, version } = await params;
  if (!isLocale(lang) || !archivedVersion("privacy", version)) notFound();
  return <LegalDocument name="privacy" lang={lang} version={version} />;
}
