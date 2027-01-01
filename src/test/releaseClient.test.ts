import { describe, expect, it, vi } from "vitest";
import { CHANGELOG_ENTRIES } from "@/data/changelog";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import {
  compareSemver,
  fetchLatestRelease,
  formatBytes,
  mergeChangelogEntries,
  normalizeGitHubRelease,
  normalizeGitHubReleasesList,
  normalizeUpdaterManifest,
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

  it("falls back cleanly to static verified v1.5.0 metadata when offline", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));
    try {
      const release = await fetchLatestRelease();
      expect(release).toEqual(FALLBACK_RELEASE);
    } finally {
      spy.mockRestore();
    }
  });

  it("normalizes updater manifest payloads with verified sizes for current version and null for future versions", () => {
    const current = normalizeUpdaterManifest({
      version: "1.5.0",
      pub_date: "2026-12-31T23:06:11Z",
      platforms: {
        "windows-x86_64-nsis": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava_1.5.0_x64-setup.exe",
        },
        "windows-x86_64-msi": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava_1.5.0_x64_en-US.msi",
        },
        "linux-x86_64-appimage": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava_1.5.0_amd64.AppImage",
        },
        "linux-x86_64-deb": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava_1.5.0_amd64.deb",
        },
        "linux-x86_64-rpm": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava-1.5.0-1.x86_64.rpm",
        },
      },
    });

    expect(current).not.toBeNull();
    expect(current!.source).toBe("live");
    expect(current!.version).toBe("1.5.0");
    expect(current!.tag).toBe("v1.5.0");
    expect(current!.assets["windows-nsis"]?.sizeBytes).toBe(5_733_548);
    expect(current!.assets["windows-nsis"]?.signatureUrl).toBe(
      "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0/AlgoJava_1.5.0_x64-setup.exe.sig"
    );
    expect(current!.assets["windows-msi"]?.sizeBytes).toBe(7_413_760);
    expect(current!.assets["linux-appimage"]?.sizeBytes).toBe(86_424_056);
    expect(current!.assets["linux-deb"]?.sizeBytes).toBe(8_319_064);
    expect(current!.assets["linux-rpm"]?.sizeBytes).toBe(8_323_679);
    expect(current!.assets["macos-dmg"]?.name).toBe("AlgoJava_1.5.0_universal.dmg");
    expect(current!.assets["macos-dmg"]?.signatureUrl).toBeNull();
    expect(current!.assets["macos-dmg"]?.sizeBytes).toBe(16_102_949);

    const future = normalizeUpdaterManifest({
      version: "v1.6.0",
      pub_date: "2027-02-01T12:00:00Z",
      platforms: {
        "windows-x86_64": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.6.0/AlgoJava_1.6.0_x64-setup.exe",
        },
        "linux-x86_64": {
          url: "https://github.com/cto-mindset/algojava-releases/releases/download/v1.6.0/AlgoJava_1.6.0_amd64.AppImage",
        },
      },
    });

    expect(future).not.toBeNull();
    expect(future!.version).toBe("1.6.0");
    expect(future!.tag).toBe("v1.6.0");
    expect(future!.assets["windows-nsis"]?.sizeBytes).toBeNull();
    expect(future!.assets["linux-appimage"]?.sizeBytes).toBeNull();
    expect(future!.assets["macos-dmg"]?.name).toBe("AlgoJava_1.6.0_universal.dmg");
    expect(future!.assets["macos-dmg"]?.sizeBytes).toBeNull();
    expect(normalizeUpdaterManifest({ version: "", platforms: {} })).toBeNull();
  });

  it("ignores stale cached responses older than the bundled fallback release", async () => {
    const staleRelease = {
      ...FALLBACK_RELEASE,
      version: "1.4.5",
      tag: "v1.4.5",
      publishedAt: "2026-12-18T16:22:56Z",
    };

    const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url === "/api/latest-release") {
        return new Response(JSON.stringify(staleRelease), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response("Rate limited", { status: 403 });
    });

    try {
      const release = await fetchLatestRelease();
      expect(release).toEqual(FALLBACK_RELEASE);
      expect(release.version).toBe("1.5.0");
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

  it("orders SemVer 2.0 prerelease stages (alpha < beta < rc < stable) and merges rc/beta releases", () => {
    expect(compareSemver("1.4.5", "1.4.5-rc.2")).toBeGreaterThan(0);
    expect(compareSemver("1.4.5-rc.2", "1.4.5-rc.1")).toBeGreaterThan(0);
    expect(compareSemver("1.4.5-rc.1", "1.4.5-beta")).toBeGreaterThan(0);
    expect(compareSemver("1.4.5-beta", "1.4.5-alpha.1")).toBeGreaterThan(0);

    const list = normalizeGitHubReleasesList([
      {
        tag_name: "v1.4.5-rc.1",
        published_at: "2026-12-06T12:00:00Z",
        prerelease: true,
      },
    ]);
    expect(list[0].channel).toBe("rc");

    const merged = mergeChangelogEntries(
      CHANGELOG_ENTRIES,
      [
        {
          version: "1.6.0-alpha.1",
          tag: "v1.6.0-alpha.1",
          date: "2026-12-12",
          channel: "alpha",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.6.0-alpha.1",
          name: "alpha",
          body: "- Unreleased alpha should remain excluded.",
        },
        {
          version: "1.6.0",
          tag: "v1.6.0",
          date: "2027-02-10",
          channel: "stable",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.6.0",
          name: "v1.6.0",
          body: "- Added Mock Interview mode.",
        },
        {
          version: "1.6.0-rc.1",
          tag: "v1.6.0-rc.1",
          date: "2027-02-09",
          channel: "rc",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.6.0-rc.1",
          name: "v1.6.0-rc.1",
          body: "- Release candidate verification.",
        },
        {
          version: "1.6.0-beta",
          tag: "v1.6.0-beta",
          date: "2027-02-08",
          channel: "beta",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.6.0-beta",
          name: "v1.6.0-beta",
          body: "- Preview diagnostics.",
        },
        {
          version: "1.4.2-beta",
          tag: "v1.4.2-beta",
          date: "2026-12-06",
          channel: "beta",
          releaseUrl:
            "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.2-beta",
          name: "v1.4.2-beta",
          body: "- Duplicate beta should not override curated entry.",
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

    expect(merged[0].version).toBe("1.6.0");
    expect(merged[0].channel).toBe("stable");
    expect(merged[0].source).toBe("live");
    expect(merged[0].en.summary).toBe("Fallback EN");
    expect(merged[0].uz.summary).toBe("Fallback UZ");
    expect(merged[1].version).toBe("1.6.0-rc.1");
    expect(merged[1].channel).toBe("rc");
    expect(merged[1].source).toBe("live");
    expect(merged[2].version).toBe("1.6.0-beta");
    expect(merged[2].channel).toBe("beta");
    expect(merged[2].source).toBe("live");
    expect(merged[3].version).toBe("1.5.0");
    expect(merged[3].channel).toBe("stable");
    expect(merged[3].source).toBe("curated");
    expect(merged[4].version).toBe("1.4.5");
    expect(merged[4].channel).toBe("stable");
    expect(merged[4].source).toBe("curated");
    expect(merged[5].version).toBe("1.4.5-rc.1");
    expect(merged[5].channel).toBe("rc");
    expect(merged[5].source).toBe("curated");
    expect(merged[6].version).toBe("1.4.2-beta");
    expect(merged[6].channel).toBe("beta");
    expect(merged[6].source).toBe("curated");
    expect(merged[7].version).toBe("1.4.0");
    expect(merged[7].source).toBe("curated");
    expect(merged.some((e) => e.version === "1.0.0-alpha.1")).toBe(false);
    expect(merged.some((e) => e.version === "1.6.0-alpha.1")).toBe(false);
  });
});
