import { describe, expect, it, vi } from "vitest";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import {
  fetchLatestRelease,
  formatBytes,
  normalizeGitHubRelease,
} from "@/lib/releaseClient";

describe("Release metadata normalizer & client", () => {
  it("normalizes GitHub release assets across Windows, Linux, and macOS platforms", () => {
    const normalized = normalizeGitHubRelease({
      tag_name: "v1.3.0",
      published_at: "2026-12-01T10:00:00Z",
      html_url: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.3.0",
      assets: [
        {
          name: "AlgoJava_1.3.0_x64-setup.exe",
          size: 12_582_912,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava_1.3.0_x64-setup.exe",
        },
        {
          name: "AlgoJava_1.3.0_x64-setup.exe.sig",
          size: 320,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava_1.3.0_x64-setup.exe.sig",
        },
        {
          name: "AlgoJava_1.3.0_amd64.AppImage",
          size: 85_000_000,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava_1.3.0_amd64.AppImage",
        },
        {
          name: "AlgoJava_1.3.0_amd64.deb",
          size: 16_000_000,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava_1.3.0_amd64.deb",
        },
        {
          name: "AlgoJava-1.3.0-1.x86_64.rpm",
          size: 16_200_000,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava-1.3.0-1.x86_64.rpm",
        },
        {
          name: "AlgoJava_1.3.0_universal.dmg",
          size: 24_500_000,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/AlgoJava_1.3.0_universal.dmg",
        },
        {
          name: "SHA256SUMS.txt",
          size: 640,
          browser_download_url:
            "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0/SHA256SUMS.txt",
        },
      ],
    });

    expect(normalized.version).toBe("1.3.0");
    expect(normalized.source).toBe("live");
    expect(normalized.assets["windows-nsis"]?.signatureUrl).toContain(".sig");
    expect(normalized.assets["linux-appimage"]?.name).toBe(
      "AlgoJava_1.3.0_amd64.AppImage"
    );
    expect(normalized.assets["linux-deb"]?.url).toContain(".deb");
    expect(normalized.assets["linux-rpm"]?.url).toContain(".rpm");
    expect(normalized.assets["macos-dmg"]?.name).toBe(
      "AlgoJava_1.3.0_universal.dmg"
    );
    expect(formatBytes(12_582_912)).toBe("12.0 MB");
  });

  it("falls back cleanly to static verified v1.3.0 metadata when offline", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));
    try {
      const release = await fetchLatestRelease();
      expect(release).toEqual(FALLBACK_RELEASE);
    } finally {
      spy.mockRestore();
    }
  });
});
