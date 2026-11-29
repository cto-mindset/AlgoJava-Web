import { normalizeGitHubRelease, type GitHubReleasePayload } from "../../src/lib/releaseClient";
import { FALLBACK_RELEASE } from "../../src/data/fallbackRelease";

interface PagesContext {
  request: Request;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=300",
};

export async function onRequestGet(_context: PagesContext): Promise<Response> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/cto-mindset/algojava-releases/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "AlgoJava-Web-Cloudflare-Pages",
        },
      }
    );

    if (!res.ok) {
      return new Response(JSON.stringify(FALLBACK_RELEASE), {
        status: 200,
        headers: CORS_HEADERS,
      });
    }

    const payload = (await res.json()) as GitHubReleasePayload;
    const normalized = normalizeGitHubRelease(payload);

    return new Response(JSON.stringify(normalized), {
      status: 200,
      headers: CORS_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify(FALLBACK_RELEASE), {
      status: 200,
      headers: CORS_HEADERS,
    });
  }
}
