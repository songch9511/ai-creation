export type MacBetaRelease = {
  owner: string;
  repository: string;
  tag: string;
  version: string;
  build: string;
  assetName: string;
  minMacOS: string;
  architectures: string;
  sha256: string;
  sizeBytes: number;
};

// Update this one record when the native Mac release is confirmed. The tag and
// asset path are version-pinned; never replace them with GitHub's /latest URL.
export const macBetaRelease: MacBetaRelease = {
  owner: "songch9511",
  repository: "taskforce-new",
  tag: "v0.1.0-beta.32",
  version: "0.1.0",
  build: "32",
  assetName: "Taskforce-0.1.0-32.dmg",
  minMacOS: "15.0",
  architectures: "Apple silicon and Intel (arm64, x86_64)",
  sha256: "5fd409b94778db971060df09a115916a6ef885df2016ed2fc15c9db866e4255c",
  sizeBytes: 8_135_822,
};

export function macBetaAssetUrl(release: MacBetaRelease = macBetaRelease): string {
  return `https://github.com/${release.owner}/${release.repository}/releases/download/${release.tag}/${release.assetName}`;
}

export function macBetaReleaseNotesUrl(release: MacBetaRelease = macBetaRelease): string {
  return `https://github.com/${release.owner}/${release.repository}/releases/tag/${release.tag}`;
}

export function isMacBetaReleaseReady(release: MacBetaRelease = macBetaRelease): boolean {
  return /^[a-f0-9]{64}$/.test(release.sha256) && Number.isSafeInteger(release.sizeBytes) && release.sizeBytes > 0;
}

export const macBetaDownloadUrl = isMacBetaReleaseReady() ? macBetaAssetUrl() : null;
