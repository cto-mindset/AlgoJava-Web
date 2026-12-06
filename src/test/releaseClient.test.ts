import { describe, expect, it, vi } from "vitest";
import { CHANGELOG_ENTRIES } from "@/data/changelog";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import {
  fetchLatestRelease,
  formatBytes,
  mergeChangelogEntries,
  normalizeGitHubRelease,
  normalizeGitHubReleasesList,
  parseReleaseBodyHighlights,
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

  it("falls back cleanly to static verified v1.4.0 metadata when offline", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));
    try {
      const release = await fetchLatestRelease();
      expect(release).toEqual(FALLBACK_RELEASE);
    } finally {
      spy.mockRestore();
    }
  });

  it("normalizes GitHub releases list and extracts non-download highlights", () => {
    const list = normalizeGitHubReleasesList([
      {
        tag_name: "v1.5.0-draft",
        draft: true,
        published_at: "2026-12-10T00:00:00Z",
      },
      {
        tag_name: "v1.5.0",
        name: "AlgoJava v1.5.0",
        published_at: "2026-12-10T12:00:00Z",
        html_url: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.5.0",
        body: [
          "Major **graph & tree** update for offline Java practice.",
          "",
          "### What's New",
          "- **New Track**: Added [Binary Trees](https://algojava.igris.uz/) with `TreeNode` harness.",
          "- **Heaps**: Added PriorityQueue challenges.",
          "",
          "### Downloads",
          "- AlgoJava_1.5.0_x64-setup.exe",
        ].join("\n"),
      },
    ]);

    expect(list).toHaveLength(1);
    expect(list[0].version).toBe("1.5.0");
    expect(list[0].date).toBe("2026-12-10");
    expect(list[0].channel).toBe("stable");

    const parsed = parseReleaseBodyHighlights(list[0].body);
    expect(parsed.summary).toBe(
      "Major graph & tree update for offline Java practice."
    );
    expect(parsed.highlights).toEqual([
      "New Track: Added Binary Trees with TreeNode harness.",
      "Heaps: Added PriorityQueue challenges.",
    ]);
  });

  it("merges newer live stable GitHub releases above curated changelog entries", () => {
    const merged = mergeChangelogEntries(
      CHANGELOG_ENTRIES,
      [
        {
          version: "1.5.0",
          tag: "v1.5.0",
          date: "2026-12-10",
          channel: "stable",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.5.0",
          name: "v1.5.0",
          body: "- Added Linked List & Graph tracks.",
        },
        {
          version: "1.4.0",
          tag: "v1.4.0",
          date: "2026-12-06",
          channel: "stable",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.0",
          name: "v1.4.0",
          body: "- Duplicate should not override curated entry.",
        },
        {
          version: "1.0.0-alpha.1",
          tag: "v1.0.0-alpha.1",
          date: "2026-11-27",
          channel: "alpha",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.0.0-alpha.1",
          name: "alpha",
          body: "- Old alpha ignored.",
        },
      ],
      "Fallback EN",
      "Fallback UZ"
    );

    expect(merged[0].version).toBe("1.5.0");
    expect(merged[0].source).toBe("live");
    expect(merged[0].en.summary).toBe("Fallback EN");
    expect(merged[0].uz.summary).toBe("Fallback UZ");
    expect(merged[1].version).toBe("1.4.0");
    expect(merged[1].source).toBe("curated");
    expect(merged.some((e) => e.version === "1.0.0-alpha.1")).toBe(false);
  });
});
