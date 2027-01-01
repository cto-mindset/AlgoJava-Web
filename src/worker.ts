import { FALLBACK_RELEASE } from "./data/fallbackRelease";
import {
  normalizeGitHubRelease,
  normalizeGitHubReleasesList,
  normalizeUpdaterManifest,
  type GitHubReleaseListItem,
  type GitHubReleasePayload,
  type UpdaterManifestPayload,
} from "./lib/releaseClient";

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  GITHUB_TOKEN?: string;
}

const LIVE_JSON_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=300",
};

const FALLBACK_JSON_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

const LATEST_MANIFEST_URL =
  "https://github.com/cto-mindset/algojava-releases/releases/latest/download/latest.json";

function buildGitHubHeaders(env: WorkerEnv): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "AlgoJava-Web-Cloudflare-Worker",
  };
  if (env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN.trim()}`;
  }
  return headers;
}

async function handleLatestRelease(env: WorkerEnv): Promise<Response> {
  // 1. Primary: GitHub Releases REST API (full asset sizes & metadata)
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases/latest",
      {
        headers: buildGitHubHeaders(env),
      }
    );

    if (res.ok) {
      const payload = (await res.json()) as GitHubReleasePayload;
      const normalized = normalizeGitHubRelease(payload);
      return new Response(JSON.stringify(normalized), {
        status: 200,
        headers: LIVE_JSON_HEADERS,
      });
    }
  } catch {
    // Fall through to CDN updater manifest.
  }

  // 2. Secondary: GitHub release download CDN (not subject to REST API rate limit)
  try {
    const manifestRes = await fetch(LATEST_MANIFEST_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "AlgoJava-Web-Cloudflare-Worker",
      },
    });

    if (manifestRes.ok) {
      const manifest = (await manifestRes.json()) as UpdaterManifestPayload;
      const normalized = normalizeUpdaterManifest(manifest);
      if (normalized) {
        return new Response(JSON.stringify(normalized), {
          status: 200,
          headers: LIVE_JSON_HEADERS,
        });
      }
    }
  } catch {
    // Fall through to static verified fallback without caching.
  }

  // 3. Final fallback: never cache fallback responses so transient outages self-heal
  return new Response(JSON.stringify(FALLBACK_RELEASE), {
    status: 200,
    headers: FALLBACK_JSON_HEADERS,
  });
}

async function handleReleasesList(env: WorkerEnv): Promise<Response> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases?per_page=15",
      {
        headers: buildGitHubHeaders(env),
      }
    );

    if (!res.ok) {
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: FALLBACK_JSON_HEADERS,
      });
    }

    const payload = (await res.json()) as GitHubReleaseListItem[];
    const normalized = Array.isArray(payload)
      ? normalizeGitHubReleasesList(payload)
      : [];
    return new Response(JSON.stringify(normalized), {
      status: 200,
      headers: LIVE_JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: FALLBACK_JSON_HEADERS,
    });
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/latest-release") {
      return handleLatestRelease(env);
    }
    if (url.pathname === "/api/releases") {
      return handleReleasesList(env);
    }
    return env.ASSETS.fetch(request);
  },
};
