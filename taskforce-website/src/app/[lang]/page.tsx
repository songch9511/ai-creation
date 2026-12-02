import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteConfig } from "@/lib/config";
import { pageMetadata, landingStructuredData, serializeStructuredData } from "@/lib/seo";
import { HomePage } from "@/components/home";
import { macBetaDownloadUrl } from "@/lib/mac-beta-release";

// The home page is English only; /ko redirects to /en (next.config.ts).
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return pageMetadata("/en");
}

export default async function Landing({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  if ((await params).lang !== "en") notFound();
  const config = getSiteConfig();
  return (
    <>
      <HomePage downloadUrl={macBetaDownloadUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(landingStructuredData(config.siteUrl)) }}
      />
    </>
  );
}
