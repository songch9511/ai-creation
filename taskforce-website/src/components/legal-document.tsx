import { archivedVersion, legalLabels, readArchivedLegalDocument, readLegalDocument, type LegalDocumentName } from "@/lib/legal";
import type { Locale } from "@/lib/locale";
import { renderMarkdown } from "@/lib/markdown";

export function LegalDocument({ name, lang, version }: { name: LegalDocumentName; lang: Locale; version?: string }) {
  const labels = legalLabels[lang];
  const other: Locale = lang === "en" ? "ko" : "en";
  const archived = version ? archivedVersion(name, version) : undefined;
  const path = archived ? `${name}/${archived.version}` : name;
  const source = archived ? readArchivedLegalDocument(name, lang, archived.version) : readLegalDocument(name, lang);
  return (
    <main id="main" className="legal">
      <nav className="legal-nav" aria-label={lang === "ko" ? "법률 문서" : "Legal documents"}>
        <a href={`/${lang}/privacy`} aria-current={name === "privacy" ? "page" : undefined}>{labels.privacy}</a>
        <a href={`/${lang}/terms`} aria-current={name === "terms" ? "page" : undefined}>{labels.terms}</a>
        <a className="legal-language" href={`/${other}/${path}`} hrefLang={other} lang={other}>
          {legalLabels[other].language}
        </a>
      </nav>
      {archived ? (
        <p className="legal-archived" role="note">
          {lang === "ko" ? `이전 버전 (${archived.label.ko})` : `Previous version (${archived.label.en})`} ·{" "}
          <a href={`/${lang}/${name}`}>{lang === "ko" ? "현재 버전" : "Current version"}</a>
        </p>
      ) : null}
      <article className="legal-body">{renderMarkdown(source)}</article>
    </main>
  );
}
