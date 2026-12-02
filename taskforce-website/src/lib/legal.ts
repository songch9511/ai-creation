import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "./locale.ts";

// content/legal is a copy of Taskforce-new/docs/legal (scripts/sync-legal.mjs).
// Edit the source there, never these copies.
export type LegalDocumentName = "privacy" | "terms";

export const legalLabels = {
  en: { privacy: "Privacy Policy", terms: "Terms of Use", language: "English" },
  ko: { privacy: "개인정보 처리방침", terms: "이용약관", language: "한국어" },
} as const satisfies Record<Locale, Record<LegalDocumentName | "language", string>>;

export function readLegalDocument(name: LegalDocumentName, lang: Locale): string {
  return readFileSync(join(process.cwd(), "content/legal", `${name}.${lang}.md`), "utf8");
}

// Replaced versions stay readable at /{lang}/privacy/{version} (privacy policy section 17, "Change history")
// and /{lang}/terms/{version}.
// Add the version here when content/legal/archive gets a new copy.
export const archivedVersions = {
  privacy: [
    { version: "beta-1.5", label: { en: "Beta 1.5", ko: "베타 1.5" } },
    { version: "beta-1.4", label: { en: "Beta 1.4", ko: "베타 1.4" } },
    { version: "beta-1.3", label: { en: "Beta 1.3", ko: "베타 1.3" } },
    { version: "beta-1.2", label: { en: "Beta 1.2", ko: "베타 1.2" } },
    { version: "beta-1.1", label: { en: "Beta 1.1", ko: "베타 1.1" } },
    { version: "beta-1.0", label: { en: "Beta 1.0", ko: "베타 1.0" } },
  ],
  terms: [
    { version: "2026-10-07", label: { en: "Effective 2026-10-07", ko: "2026-10-07 시행" } },
    { version: "2026-10-04", label: { en: "Effective 2026-10-04", ko: "2026-10-04 시행" } },
    { version: "2026-09-29", label: { en: "Effective 2026-09-29", ko: "2026-09-29 시행" } },
  ],
} as const satisfies Record<LegalDocumentName, readonly { version: string; label: Record<Locale, string> }[]>;

export function archivedVersion(name: LegalDocumentName, version: string) {
  return (archivedVersions[name] as readonly { version: string; label: Record<Locale, string> }[]).find((v) => v.version === version);
}

export function readArchivedLegalDocument(name: LegalDocumentName, lang: Locale, version: string): string {
  if (!archivedVersion(name, version)) throw new Error(`Unknown ${name} version ${version}`);
  return readFileSync(join(process.cwd(), "content/legal/archive", `${name}.${lang}.${version}.md`), "utf8");
}
