import { useEffect, useState } from "react";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import type {
  NormalizedRelease,
  PlatformKind,
  ReleaseAssetInfo,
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

export async function fetchLatestRelease(
  signal?: AbortSignal
): Promise<NormalizedRelease> {
  // 1. Prefer Cloudflare Pages Function edge cache
  try {
    const res = await fetch("/api/latest-release", {
      signal,
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json: unknown = await res.json();
      if (isNormalizedRelease(json)) {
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
        return normalizeGitHubRelease(payload);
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
