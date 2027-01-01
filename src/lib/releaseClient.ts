import { useEffect, useMemo, useState } from "react";
import type { ChangelogEntry } from "@/data/changelog";
import { CHANGELOG_ENTRIES } from "@/data/changelog";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import type {
  NormalizedRelease,
  PlatformKind,
  ReleaseAssetInfo,
  RemoteReleaseSummary,
} from "@/types/release";

export interface GitHubReleaseAssetPayload {
  name: string;
  size: number;
  browser_download_url: string;
}

export interface GitHubReleasePayload {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets: GitHubReleaseAssetPayload[];
}

function classifyAssetKind(name: string): PlatformKind | null {
  if (name.endsWith("-setup.exe")) return "windows-nsis";
  if (name.endsWith(".msi")) return "windows-msi";
  if (name.endsWith(".AppImage")) return "linux-appimage";
  if (name.endsWith(".deb")) return "linux-deb";
  if (name.endsWith(".rpm")) return "linux-rpm";
  if (name.endsWith(".dmg")) return "macos-dmg";
  if (name === "SHA256SUMS.txt") return "checksums";
  return null;
}

/**
 * Normalizes a GitHub Releases API payload into AlgoJava website platform metadata.
 */
export function normalizeGitHubRelease(
  payload: GitHubReleasePayload
): NormalizedRelease {
  const tag = payload.tag_name?.trim() || FALLBACK_RELEASE.tag;
  const version = tag.startsWith("v") ? tag.slice(1) : tag;
  const sigByName = new Map<string, string>();

  for (const asset of payload.assets ?? []) {
    if (asset.name.endsWith(".sig")) {
      sigByName.set(asset.name, asset.browser_download_url);
    }
  }

  const assets: Partial<Record<PlatformKind, ReleaseAssetInfo>> = {};
  let checksumsUrl = `https://github.com/cto-mindset/algojava-releases/releases/download/${encodeURIComponent(tag)}/SHA256SUMS.txt`;

  for (const asset of payload.assets ?? []) {
    if (asset.name.endsWith(".sig")) continue;
    const kind = classifyAssetKind(asset.name);
    if (!kind) continue;

    if (kind === "checksums") {
      checksumsUrl = asset.browser_download_url;
      continue;
    }

    assets[kind] = {
      kind,
      name: asset.name,
      url: asset.browser_download_url,
      signatureUrl: sigByName.get(`${asset.name}.sig`) ?? null,
      sizeBytes: typeof asset.size === "number" ? asset.size : null,
    };
  }

  return {
    version,
    tag,
    publishedAt: payload.published_at || FALLBACK_RELEASE.publishedAt,
    releaseUrl:
      payload.html_url ||
      `https://github.com/cto-mindset/algojava-releases/releases/tag/${encodeURIComponent(tag)}`,
    checksumsUrl,
    source: "live",
    assets,
  };
}

export function formatBytes(bytes: number | null): string | null {
  if (bytes === null || !Number.isFinite(bytes) || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function isNormalizedRelease(value: unknown): value is NormalizedRelease {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<NormalizedRelease>;
  return (
    typeof candidate.version === "string" &&
    typeof candidate.tag === "string" &&
    typeof candidate.assets === "object" &&
    candidate.assets !== null
  );
}

export interface UpdaterManifestPlatform {
  url: string;
  signature?: string;
}

export interface UpdaterManifestPayload {
  version: string;
  pub_date?: string;
  platforms?: Record<string, UpdaterManifestPlatform | undefined>;
}

const RELEASE_REPO_BASE = "https://github.com/cto-mindset/algojava-releases/releases";

function extractFilename(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const segments = pathname.split("/").filter(Boolean);
    return segments[segments.length - 1] ?? url;
  } catch {
    const segments = url.split("/").filter(Boolean);
    return segments[segments.length - 1] ?? url;
  }
}

/**
 * Normalizes a release updater manifest (`latest.json`) served from GitHub CDN
 * when the unauthenticated REST API is rate-limited.
 */
export function normalizeUpdaterManifest(
  payload: UpdaterManifestPayload
): NormalizedRelease | null {
  if (
    typeof payload.version !== "string" ||
    payload.version.trim().length === 0 ||
    !payload.platforms ||
    typeof payload.platforms !== "object"
  ) {
    return null;
  }

  const rawVersion = payload.version.trim();
  const version = rawVersion.startsWith("v") ? rawVersion.slice(1) : rawVersion;
  const tag = `v${version}`;
  const encodedTag = encodeURIComponent(tag);
  const platforms = payload.platforms;
  const matchesFallbackVersion = version === FALLBACK_RELEASE.version;

  const platformMappings: Array<{
    kind: Exclude<PlatformKind, "checksums" | "macos-dmg">;
    entry: UpdaterManifestPlatform | undefined;
  }> = [
    {
      kind: "windows-nsis",
      entry: platforms["windows-x86_64-nsis"] ?? platforms["windows-x86_64"],
    },
    {
      kind: "windows-msi",
      entry: platforms["windows-x86_64-msi"],
    },
    {
      kind: "linux-appimage",
      entry: platforms["linux-x86_64-appimage"] ?? platforms["linux-x86_64"],
    },
    {
      kind: "linux-deb",
      entry: platforms["linux-x86_64-deb"],
    },
    {
      kind: "linux-rpm",
      entry: platforms["linux-x86_64-rpm"],
    },
  ];

  const assets: Partial<Record<PlatformKind, ReleaseAssetInfo>> = {};

  for (const { kind, entry } of platformMappings) {
    const url = entry?.url?.trim();
    if (!url) continue;
    assets[kind] = {
      kind,
      name: extractFilename(url),
      url,
      signatureUrl: `${url}.sig`,
      sizeBytes: matchesFallbackVersion
        ? (FALLBACK_RELEASE.assets[kind]?.sizeBytes ?? null)
        : null,
    };
  }

  const macDmgName = `AlgoJava_${version}_universal.dmg`;
  assets["macos-dmg"] = {
    kind: "macos-dmg",
    name: macDmgName,
    url: `${RELEASE_REPO_BASE}/download/${encodedTag}/${macDmgName}`,
    signatureUrl: null,
    sizeBytes: matchesFallbackVersion
      ? (FALLBACK_RELEASE.assets["macos-dmg"]?.sizeBytes ?? null)
      : null,
  };

  return {
    version,
    tag,
    publishedAt: payload.pub_date?.trim() || FALLBACK_RELEASE.publishedAt,
    releaseUrl: `${RELEASE_REPO_BASE}/tag/${encodedTag}`,
    checksumsUrl: `${RELEASE_REPO_BASE}/download/${encodedTag}/SHA256SUMS.txt`,
    source: "live",
    assets,
  };
}

export async function fetchLatestRelease(
  signal?: AbortSignal
): Promise<NormalizedRelease> {
  // 1. Prefer Cloudflare Worker edge endpoint
  try {
    const res = await fetch("/api/latest-release", {
      signal,
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json: unknown = await res.json();
      if (
        isNormalizedRelease(json) &&
        compareSemver(json.version, FALLBACK_RELEASE.version) >= 0
      ) {
        return json;
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
  }

  // 2. Fallback to public GitHub Releases API directly (works in static preview / Vite dev)
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases/latest",
      {
        signal,
        headers: { Accept: "application/vnd.github+json" },
      }
    );
    if (res.ok) {
      const payload = (await res.json()) as GitHubReleasePayload;
      if (payload?.tag_name && Array.isArray(payload.assets)) {
        const normalized = normalizeGitHubRelease(payload);
        if (compareSemver(normalized.version, FALLBACK_RELEASE.version) >= 0) {
          return normalized;
        }
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
  }

  return FALLBACK_RELEASE;
}

export function useLatestRelease(): {
  release: NormalizedRelease;
  loading: boolean;
} {
  const [release, setRelease] = useState<NormalizedRelease>(FALLBACK_RELEASE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    void fetchLatestRelease(controller.signal)
      .then((next) => {
        if (mounted) setRelease(next);
      })
      .catch(() => {
        if (mounted) setRelease(FALLBACK_RELEASE);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  return { release, loading };
}

export interface GitHubReleaseListItem {
  tag_name: string;
  name?: string;
  body?: string;
  published_at?: string;
  html_url?: string;
  draft?: boolean;
  prerelease?: boolean;
}

export interface MergedChangelogItem extends ChangelogEntry {
  source: "curated" | "live";
}

function classifyChannel(
  version: string,
  prerelease?: boolean
): "stable" | "alpha" | "beta" | "rc" {
  const lower = version.toLowerCase();
  if (lower.includes("-alpha")) return "alpha";
  if (lower.includes("-rc") || lower.includes("-candidate")) return "rc";
  if (lower.includes("-beta")) return "beta";
  if (prerelease) return "beta";
  return "stable";
}

export function normalizeGitHubReleasesList(
  items: readonly GitHubReleaseListItem[]
): RemoteReleaseSummary[] {
  const out: RemoteReleaseSummary[] = [];
  for (const item of items) {
    if (item.draft) continue;
    const tag = item.tag_name?.trim();
    if (!tag) continue;
    const version = tag.startsWith("v") ? tag.slice(1) : tag;
    const rawDate = item.published_at?.trim() ?? "";
    const dateMatch = /^(\d{4}-\d{2}-\d{2})/.exec(rawDate);
    out.push({
      version,
      tag,
      date: dateMatch ? dateMatch[1] : rawDate.slice(0, 10),
      channel: classifyChannel(version, item.prerelease),
      releaseUrl:
        item.html_url ||
        `https://github.com/cto-mindset/algojava-releases/releases/tag/${encodeURIComponent(tag)}`,
      name: item.name?.trim() || tag,
      body: item.body ?? "",
    });
  }
  return out;
}

function cleanMarkdownText(raw: string): string {
  return raw
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseReleaseBodyHighlights(body: string): {
  summary: string;
  highlights: string[];
} {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const highlights: string[] = [];
  let summary = "";

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    if (
      /^#{1,3}\s*(Downloads|Windows Installers)/i.test(trimmed)
    ) {
      break;
    }

    if (/^#{1,6}\s+/.test(trimmed)) {
      continue;
    }

    const bulletMatch = /^[-*]\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      const cleaned = cleanMarkdownText(bulletMatch[1]);
      if (cleaned && highlights.length < 10) {
        highlights.push(cleaned);
      }
      continue;
    }

    if (!summary) {
      summary = cleanMarkdownText(trimmed);
    }
  }

  return { summary, highlights };
}

function parseSemverParts(version: string): {
  major: number;
  minor: number;
  patch: number;
  preIdentifiers: string[];
} {
  const cleaned = version.startsWith("v") ? version.slice(1) : version;
  const [base, pre] = cleaned.split("-", 2);
  const [maj = "0", min = "0", pat = "0"] = base.split(".");
  return {
    major: Number.parseInt(maj, 10) || 0,
    minor: Number.parseInt(min, 10) || 0,
    patch: Number.parseInt(pat, 10) || 0,
    preIdentifiers: pre ? pre.split(".").filter(Boolean) : [],
  };
}

function comparePreIdentifiers(a: string[], b: string[]): number {
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i += 1) {
    const idA = a[i];
    const idB = b[i];
    if (idA === undefined) return -1;
    if (idB === undefined) return 1;

    const numA = /^\d+$/.test(idA) ? Number.parseInt(idA, 10) : null;
    const numB = /^\d+$/.test(idB) ? Number.parseInt(idB, 10) : null;
    if (numA !== null && numB !== null) {
      if (numA !== numB) return numA - numB;
      continue;
    }
    if (numA !== null) return -1;
    if (numB !== null) return 1;

    const cmp = idA.localeCompare(idB);
    if (cmp !== 0) return cmp;
  }
  return 0;
}

export function compareSemver(a: string, b: string): number {
  const pa = parseSemverParts(a);
  const pb = parseSemverParts(b);
  if (pa.major !== pb.major) return pa.major - pb.major;
  if (pa.minor !== pb.minor) return pa.minor - pb.minor;
  if (pa.patch !== pb.patch) return pa.patch - pb.patch;
  const aIsPre = pa.preIdentifiers.length > 0;
  const bIsPre = pb.preIdentifiers.length > 0;
  if (aIsPre !== bIsPre) return aIsPre ? -1 : 1;
  if (aIsPre) return comparePreIdentifiers(pa.preIdentifiers, pb.preIdentifiers);
  return 0;
}

export function mergeChangelogEntries(
  staticEntries: readonly ChangelogEntry[],
  remoteReleases: readonly RemoteReleaseSummary[],
  fallbackSummaryEn: string,
  fallbackSummaryUz: string
): MergedChangelogItem[] {
  const curated: MergedChangelogItem[] = staticEntries.map((entry) => ({
    ...entry,
    source: "curated",
  }));

  const existingVersions = new Set(staticEntries.map((e) => e.version));
  const newestStaticVersion = staticEntries[0]?.version ?? "0.0.0";
  const liveAdditions: MergedChangelogItem[] = [];

  for (const remote of remoteReleases) {
    if (
      remote.channel !== "stable" &&
      remote.channel !== "beta" &&
      remote.channel !== "rc"
    ) {
      continue;
    }
    if (existingVersions.has(remote.version)) continue;
    if (compareSemver(remote.version, newestStaticVersion) <= 0) continue;

    existingVersions.add(remote.version);
    const parsed = parseReleaseBodyHighlights(remote.body);
    const summaryEn = parsed.summary || fallbackSummaryEn;
    const summaryUz = parsed.summary || fallbackSummaryUz;

    liveAdditions.push({
      version: remote.version,
      tag: remote.tag,
      date: remote.date,
      channel: remote.channel,
      releaseUrl: remote.releaseUrl,
      source: "live",
      en: {
        summary: summaryEn,
        highlights: parsed.highlights,
      },
      uz: {
        summary: summaryUz,
        highlights: parsed.highlights,
      },
    });
  }

  return [...liveAdditions, ...curated].sort((a, b) =>
    compareSemver(b.version, a.version)
  );
}

function isRemoteReleaseSummaryArray(
  value: unknown
): value is RemoteReleaseSummary[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Partial<RemoteReleaseSummary>).version === "string" &&
        typeof (item as Partial<RemoteReleaseSummary>).tag === "string"
    )
  );
}

export async function fetchReleasesList(
  signal?: AbortSignal
): Promise<RemoteReleaseSummary[]> {
  try {
    const res = await fetch("/api/releases", {
      signal,
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json: unknown = await res.json();
      if (isRemoteReleaseSummaryArray(json)) {
        return json;
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
  }

  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases?per_page=15",
      {
        signal,
        headers: { Accept: "application/vnd.github+json" },
      }
    );
    if (res.ok) {
      const payload = (await res.json()) as GitHubReleaseListItem[];
      if (Array.isArray(payload)) {
        return normalizeGitHubReleasesList(payload);
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
  }

  return [];
}

export function useChangelogReleases(
  fallbackSummaryEn: string,
  fallbackSummaryUz: string
): {
  entries: MergedChangelogItem[];
  syncedLive: boolean;
} {
  const [remoteReleases, setRemoteReleases] = useState<RemoteReleaseSummary[]>(
    []
  );
  const [syncedLive, setSyncedLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    void fetchReleasesList(controller.signal)
      .then((list) => {
        if (!mounted) return;
        if (list.length > 0) {
          setRemoteReleases(list);
          setSyncedLive(true);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const entries = useMemo(
    () =>
      mergeChangelogEntries(
        CHANGELOG_ENTRIES,
        remoteReleases,
        fallbackSummaryEn,
        fallbackSummaryUz
      ),
    [remoteReleases, fallbackSummaryEn, fallbackSummaryUz]
  );

  return { entries, syncedLive };
}
