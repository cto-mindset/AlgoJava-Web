import type { NormalizedRelease } from "@/types/release";

const V150_BASE =
  "https://github.com/cto-mindset/algojava-releases/releases/download/v1.5.0";

export const FALLBACK_RELEASE: NormalizedRelease = {
  version: "1.5.0",
  tag: "v1.5.0",
  publishedAt: "2026-12-31T23:06:11Z",
  releaseUrl:
    "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.5.0",
  checksumsUrl: `${V150_BASE}/SHA256SUMS.txt`,
  source: "fallback",
  assets: {
    "windows-nsis": {
      kind: "windows-nsis",
      name: "AlgoJava_1.5.0_x64-setup.exe",
      url: `${V150_BASE}/AlgoJava_1.5.0_x64-setup.exe`,
      signatureUrl: `${V150_BASE}/AlgoJava_1.5.0_x64-setup.exe.sig`,
      sizeBytes: 5_733_548,
    },
    "windows-msi": {
      kind: "windows-msi",
      name: "AlgoJava_1.5.0_x64_en-US.msi",
      url: `${V150_BASE}/AlgoJava_1.5.0_x64_en-US.msi`,
      signatureUrl: `${V150_BASE}/AlgoJava_1.5.0_x64_en-US.msi.sig`,
      sizeBytes: 7_413_760,
    },
    "linux-appimage": {
      kind: "linux-appimage",
      name: "AlgoJava_1.5.0_amd64.AppImage",
      url: `${V150_BASE}/AlgoJava_1.5.0_amd64.AppImage`,
      signatureUrl: `${V150_BASE}/AlgoJava_1.5.0_amd64.AppImage.sig`,
      sizeBytes: 86_424_056,
    },
    "linux-deb": {
      kind: "linux-deb",
      name: "AlgoJava_1.5.0_amd64.deb",
      url: `${V150_BASE}/AlgoJava_1.5.0_amd64.deb`,
      signatureUrl: `${V150_BASE}/AlgoJava_1.5.0_amd64.deb.sig`,
      sizeBytes: 8_319_064,
    },
    "linux-rpm": {
      kind: "linux-rpm",
      name: "AlgoJava-1.5.0-1.x86_64.rpm",
      url: `${V150_BASE}/AlgoJava-1.5.0-1.x86_64.rpm`,
      signatureUrl: `${V150_BASE}/AlgoJava-1.5.0-1.x86_64.rpm.sig`,
      sizeBytes: 8_323_679,
    },
    "macos-dmg": {
      kind: "macos-dmg",
      name: "AlgoJava_1.5.0_universal.dmg",
      url: `${V150_BASE}/AlgoJava_1.5.0_universal.dmg`,
      signatureUrl: null,
      sizeBytes: 16_102_949,
    },
  },
};
