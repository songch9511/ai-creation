import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MacBetaDownloadPage } from "@/components/mac-beta-download";
import { getSiteConfig } from "@/lib/config";
import { macBetaRelease } from "@/lib/mac-beta-release";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return pageMetadata("/en/download");
}

export default async function Page({ params }: Props) {
  if ((await params).lang !== "en") notFound();
  return <MacBetaDownloadPage release={macBetaRelease} contactEmail={getSiteConfig().contactEmail} />;
}
