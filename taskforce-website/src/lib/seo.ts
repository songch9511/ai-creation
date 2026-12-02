import type { Metadata } from "next";
import { copy } from "./site.ts";

// BRAND.md name tags: the English site's <title> uses "AI project manager for founders". "Real AI Manager"
// appears only on the page itself, next to its proof.
export const landingTitle = "Taskforce — AI project manager for founders";
export const landingDescription =
  "Taskforce finds what you committed to in your meeting notes, Slack, and email, then organizes and tracks it for you, so founders and consultants in back-to-back meetings never miss what they promised.";

export const socialImageAlt =
  "Taskforce. Never miss what you promised. A meeting note with “I’ll send the proposal by Friday.” highlighted, and the Mac launcher listing that task with the same line.";
// Version the image URL so link previews refresh after a brand change.
const socialImage = {
  url: "/en/opengraph-image?v=taskforce-20260930",
  width: 1200,
  height: 630,
  alt: socialImageAlt,
};

type Page = { title: string; description: string; lang: "en" | "ko"; alternate?: string };

export const publicPages = {
  "/en/pricing": {
    title: "Taskforce pricing — $9.99 monthly or $101.90 yearly",
    description: "Try Taskforce for Mac free for 7 days. Choose $9.99 monthly or $101.90 yearly, with included AI processing and no automatic overage charges.",
    lang: "en",
  },
  "/en": { title: landingTitle, description: landingDescription, lang: "en" },
  "/en/download": {
    title: "Download Taskforce for Mac beta",
    description:
      "Download the Taskforce Mac beta for macOS 15 or later. Google sign-in is required; the iPhone app is not available in this beta.",
    lang: "en",
  },
  "/en/privacy": {
    title: "Privacy Policy",
    description:
      "What Taskforce, the AI project manager, processes from Notion, Google, and Slack, why, where, and for how long, and how to stop or delete it.",
    lang: "en",
    alternate: "/ko/privacy",
  },
  "/ko/privacy": {
    title: "개인정보 처리방침",
    description:
      "Taskforce(AI 프로젝트 매니저)가 Notion · Google · Slack에서 받은 정보를 어떤 목적으로, 어디에, 얼마 동안 처리하는지와 처리를 멈추거나 지우는 방법을 설명합니다.",
    lang: "ko",
    alternate: "/en/privacy",
  },
  "/en/terms": {
    title: "Terms of Use (Beta)",
    description: "The terms for using the Taskforce Mac beta for macOS 15 or later.",
    lang: "en",
    alternate: "/ko/terms",
  },
  "/ko/terms": {
    title: "이용약관 (베타)",
    description: "macOS 15 이상용 Taskforce Mac 베타의 이용약관입니다.",
    lang: "ko",
    alternate: "/en/terms",
  },
} as const satisfies Record<string, Page>;

export type PublicPath = keyof typeof publicPages;

export function pageMetadata(path: PublicPath): Metadata {
  const page: Page = publicPages[path];
  const title = path === "/en" ? page.title : `${page.title} · Taskforce`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: {
      canonical: path,
      ...(page.alternate
        ? { languages: { [page.lang]: path, [page.lang === "en" ? "ko" : "en"]: page.alternate } }
        : {}),
    },
    openGraph: {
      type: "website", siteName: "Taskforce", locale: page.lang === "ko" ? "ko_KR" : "en_US",
      url: path, title, description: page.description,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: [socialImage] },
  };
}

export function landingStructuredData(siteUrl: string) {
  const origin = new URL(siteUrl).origin;
  const pageUrl = `${origin}/en`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": `${origin}/#website`,
        name: "Taskforce", url: `${origin}/`, inLanguage: "en",
      },
      {
        "@type": "WebPage", "@id": `${pageUrl}#webpage`,
        url: pageUrl, name: landingTitle, description: landingDescription,
        inLanguage: "en", isPartOf: { "@id": `${origin}/#website` },
        mainEntity: { "@id": `${pageUrl}#app` },
      },
      {
        "@type": "SoftwareApplication", "@id": `${pageUrl}#app`,
        name: "Taskforce", url: pageUrl, applicationCategory: "BusinessApplication",
        operatingSystem: "macOS 15 or later",
        description: landingDescription,
        featureList: Object.values(copy.claims),
      },
    ],
  };
}

export function serializeStructuredData(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
