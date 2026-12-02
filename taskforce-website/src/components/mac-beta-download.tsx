import type { MacBetaRelease } from "@/lib/mac-beta-release";
import { isMacBetaReleaseReady, macBetaAssetUrl, macBetaReleaseNotesUrl } from "@/lib/mac-beta-release";
import { privacyPolicyUrl, termsUrl, copy } from "@/lib/site";

const text = {
  title: "Taskforce for Mac beta",
  download: "Download Mac beta",
  preparing: "Mac beta download preparing",
  releaseNotes: "GitHub release notes",
  version: "Version",
  requires: "Requires",
  installer: "Installer",
  fileSize: "File size",
  checksum: "SHA-256",
  pending: "Shown when the release is confirmed",
  installTitle: "Install",
  install: [
    "Download the DMG and open it.",
    "Drag Taskforce to Applications.",
    "Eject the mounted disk image, then open Taskforce from Applications.",
  ],
  firstRunTitle: "First run",
  firstRun: [
    "Sign in with Google.",
    "Open Settings > Connections to check which sources are available to your beta account and connect them.",
    "Press Option–Space to open your tasks.",
  ],
  aboutNote: "Settings > About shows the installed version and build.",
  connectionsTitle: "Service connections",
  connections:
    "Google sign-in and connected services are separate. Service connections depend on beta enablement and provider approval. Check Connections in the app for current availability; Google sign-in does not enable Google services.",
  iphoneTitle: "iPhone availability",
  iphone: "The iPhone app is not available in this beta.",
} as const;

function formatSize(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

export function MacBetaDownloadPage({
  release,
  contactEmail,
}: {
  release: MacBetaRelease;
  contactEmail: string;
}) {
  const ready = isMacBetaReleaseReady(release);
  return (
    <main id="main" className="download-page">
      <nav className="legal-nav" aria-label="Page links">
        <a href="/en">Taskforce</a>
        <a href={privacyPolicyUrl}>Privacy</a>
        <a href={termsUrl}>Terms</a>
      </nav>
      <h1>{text.title}</h1>
      <p className="download-summary">
        macOS {release.minMacOS}+ beta · Google sign-in · {copy.iphoneAvailability}.
      </p>
      <div className="download-action">
        {ready
          ? <a className="button" href={macBetaAssetUrl(release)} rel="noopener noreferrer">{text.download}</a>
          : <span className="button button-soon">{text.preparing}</span>}
        <a href={macBetaReleaseNotesUrl(release)} rel="noopener noreferrer">{text.releaseNotes}</a>
      </div>

      <dl className="download-facts">
        <dt>{text.version}</dt>
        <dd>{release.version} ({release.build}) beta</dd>
        <dt>{text.requires}</dt>
        <dd>macOS {release.minMacOS} or later</dd>
        <dt>{text.installer}</dt>
        <dd>{release.assetName}</dd>
        <dt>Architecture</dt>
        <dd>{release.architectures}</dd>
        <dt>{text.fileSize}</dt>
        <dd>{ready ? formatSize(release.sizeBytes) : text.pending}</dd>
        <dt>{text.checksum}</dt>
        <dd className="download-checksum">{ready ? release.sha256 : text.pending}</dd>
      </dl>

      <section aria-labelledby="download-install-title">
        <h2 id="download-install-title">{text.installTitle}</h2>
        <ol>{text.install.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <section aria-labelledby="download-first-run-title">
        <h2 id="download-first-run-title">{text.firstRunTitle}</h2>
        <ol>{text.firstRun.map((step) => <li key={step}>{step}</li>)}</ol>
        <p>{text.aboutNote}</p>
      </section>

      <section aria-labelledby="download-connections-title">
        <h2 id="download-connections-title">{text.connectionsTitle}</h2>
        <p>{text.connections}</p>
      </section>

      <section aria-labelledby="download-iphone-title">
        <h2 id="download-iphone-title">{text.iphoneTitle}</h2>
        <p>{text.iphone}</p>
      </section>

      <p className="download-contact">
        <a href={privacyPolicyUrl}>Privacy policy</a>
        <a href={termsUrl}>Terms of use</a>
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
    </main>
  );
}
