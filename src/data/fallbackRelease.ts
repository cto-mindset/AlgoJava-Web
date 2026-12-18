import type { NormalizedRelease } from "@/types/release";

const V145_BASE =
  "https://github.com/cto-mindset/algojava-releases/releases/download/v1.4.5";

export const FALLBACK_RELEASE: NormalizedRelease = {
  version: "1.4.5",
  tag: "v1.4.5",
  publishedAt: "2026-12-18T16:22:56Z",
  releaseUrl:
    "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.5",
  checksumsUrl: `${V145_BASE}/SHA256SUMS.txt`,
  source: "fallback",
  assets: {
    "windows-nsis": {
      kind: "windows-nsis",
      name: "AlgoJava_1.4.5_x64-setup.exe",
      url: `${V145_BASE}/AlgoJava_1.4.5_x64-setup.exe`,
      signatureUrl: `${V145_BASE}/AlgoJava_1.4.5_x64-setup.exe.sig`,
      sizeBytes: 5_447_099,
    },
    "windows-msi": {
      kind: "windows-msi",
      name: "AlgoJava_1.4.5_x64_en-US.msi",
      url: `${V145_BASE}/AlgoJava_1.4.5_x64_en-US.msi`,
      signatureUrl: `${V145_BASE}/AlgoJava_1.4.5_x64_en-US.msi.sig`,
      sizeBytes: 7_102_464,
    },
    "linux-appimage": {
      kind: "linux-appimage",
      name: "AlgoJava_1.4.5_amd64.AppImage",
      url: `${V145_BASE}/AlgoJava_1.4.5_amd64.AppImage`,
      signatureUrl: `${V145_BASE}/AlgoJava_1.4.5_amd64.AppImage.sig`,
      sizeBytes: 86_137_336,
    },
    "linux-deb": {
      kind: "linux-deb",
      name: "AlgoJava_1.4.5_amd64.deb",
      url: `${V145_BASE}/AlgoJava_1.4.5_amd64.deb`,
      signatureUrl: `${V145_BASE}/AlgoJava_1.4.5_amd64.deb.sig`,
      sizeBytes: 8_021_170,
    },
    "linux-rpm": {
      kind: "linux-rpm",
      name: "AlgoJava-1.4.5-1.x86_64.rpm",
      url: `${V145_BASE}/AlgoJava-1.4.5-1.x86_64.rpm`,
      signatureUrl: `${V145_BASE}/AlgoJava-1.4.5-1.x86_64.rpm.sig`,
      sizeBytes: 8_026_803,
    },
    "macos-dmg": {
      kind: "macos-dmg",
      name: "AlgoJava_1.4.5_universal.dmg",
      url: `${V145_BASE}/AlgoJava_1.4.5_universal.dmg`,
      signatureUrl: null,
      sizeBytes: 15_446_549,
    },
  },
};
