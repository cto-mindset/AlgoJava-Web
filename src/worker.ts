import { FALLBACK_RELEASE } from "./data/fallbackRelease";
import {
  normalizeGitHubRelease,
  normalizeGitHubReleasesList,
  type GitHubReleaseListItem,
  type GitHubReleasePayload,
} from "./lib/releaseClient";

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const JSON_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=300",
};

async function handleLatestRelease(): Promise<Response> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "AlgoJava-Web-Cloudflare-Worker",
        },
      }
    );

    if (!res.ok) {
      return new Response(JSON.stringify(FALLBACK_RELEASE), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    const payload = (await res.json()) as GitHubReleasePayload;
    const normalized = normalizeGitHubRelease(payload);
    return new Response(JSON.stringify(normalized), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify(FALLBACK_RELEASE), {
      status: 200,
      headers: JSON_HEADERS,
    });
  }
}

async function handleReleasesList(): Promise<Response> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases?per_page=15",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "AlgoJava-Web-Cloudflare-Worker",
        },
      }
    );

    if (!res.ok) {
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    const payload = (await res.json()) as GitHubReleaseListItem[];
    const normalized = Array.isArray(payload)
      ? normalizeGitHubReleasesList(payload)
      : [];
    return new Response(JSON.stringify(normalized), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: JSON_HEADERS,
    });
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/latest-release") {
      return handleLatestRelease();
    }
    if (url.pathname === "/api/releases") {
      return handleReleasesList();
    }
    return env.ASSETS.fetch(request);
  },
};
