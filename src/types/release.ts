export type ClientOs = "windows" | "linux" | "macos" | "unknown";

export type PlatformKind =
  | "windows-nsis"
  | "windows-msi"
  | "linux-appimage"
  | "linux-deb"
  | "linux-rpm"
  | "macos-dmg"
  | "checksums";

export interface ReleaseAssetInfo {
  kind: PlatformKind;
  name: string;
  url: string;
  signatureUrl: string | null;
  sizeBytes: number | null;
}

export interface NormalizedRelease {
  version: string;
  tag: string;
  publishedAt: string;
  releaseUrl: string;
  checksumsUrl: string;
  source: "live" | "fallback";
  assets: Partial<Record<PlatformKind, ReleaseAssetInfo>>;
}

export interface RemoteReleaseSummary {
  version: string;
  tag: string;
  date: string;
  channel: "stable" | "alpha" | "beta" | "rc";
  releaseUrl: string;
  name: string;
  body: string;
}
