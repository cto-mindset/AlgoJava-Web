import type { NormalizedRelease } from "@/types/release";

const V140_BASE =
  "https://github.com/cto-mindset/algojava-releases/releases/download/v1.4.0";

export const FALLBACK_RELEASE: NormalizedRelease = {
  version: "1.4.0",
  tag: "v1.4.0",
  publishedAt: "2026-12-06T09:05:00Z",
  releaseUrl:
    "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.0",
  checksumsUrl: `${V140_BASE}/SHA256SUMS.txt`,
  source: "fallback",
  assets: {
    "windows-nsis": {
      kind: "windows-nsis",
      name: "AlgoJava_1.4.0_x64-setup.exe",
      url: `${V140_BASE}/AlgoJava_1.4.0_x64-setup.exe`,
      signatureUrl: `${V140_BASE}/AlgoJava_1.4.0_x64-setup.exe.sig`,
      sizeBytes: 5_301_881,
    },
    "windows-msi": {
      kind: "windows-msi",
      name: "AlgoJava_1.4.0_x64_en-US.msi",
      url: `${V140_BASE}/AlgoJava_1.4.0_x64_en-US.msi`,
      signatureUrl: `${V140_BASE}/AlgoJava_1.4.0_x64_en-US.msi.sig`,
      sizeBytes: 6_905_856,
    },
    "linux-appimage": {
      kind: "linux-appimage",
      name: "AlgoJava_1.4.0_amd64.AppImage",
      url: `${V140_BASE}/AlgoJava_1.4.0_amd64.AppImage`,
      signatureUrl: `${V140_BASE}/AlgoJava_1.4.0_amd64.AppImage.sig`,
      sizeBytes: 85_936_632,
    },
    "linux-deb": {
      kind: "linux-deb",
      name: "AlgoJava_1.4.0_amd64.deb",
      url: `${V140_BASE}/AlgoJava_1.4.0_amd64.deb`,
      signatureUrl: `${V140_BASE}/AlgoJava_1.4.0_amd64.deb.sig`,
      sizeBytes: 7_716_846,
    },
    "linux-rpm": {
      kind: "linux-rpm",
      name: "AlgoJava-1.4.0-1.x86_64.rpm",
      url: `${V140_BASE}/AlgoJava-1.4.0-1.x86_64.rpm`,
      signatureUrl: `${V140_BASE}/AlgoJava-1.4.0-1.x86_64.rpm.sig`,
      sizeBytes: 7_722_331,
    },
    "macos-dmg": {
      kind: "macos-dmg",
      name: "AlgoJava_1.4.0_universal.dmg",
      url: `${V140_BASE}/AlgoJava_1.4.0_universal.dmg`,
      signatureUrl: null,
      sizeBytes: 15_078_205,
    },
  },
};
