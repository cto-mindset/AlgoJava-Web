import type { NormalizedRelease } from "@/types/release";

const V130_BASE =
  "https://github.com/cto-mindset/algojava-releases/releases/download/v1.3.0";

export const FALLBACK_RELEASE: NormalizedRelease = {
  version: "1.3.0",
  tag: "v1.3.0",
  publishedAt: "2026-12-02T19:00:00Z",
  releaseUrl:
    "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.3.0",
  checksumsUrl: `${V130_BASE}/SHA256SUMS.txt`,
  source: "fallback",
  assets: {
    "windows-nsis": {
      kind: "windows-nsis",
      name: "AlgoJava_1.3.0_x64-setup.exe",
      url: `${V130_BASE}/AlgoJava_1.3.0_x64-setup.exe`,
      signatureUrl: `${V130_BASE}/AlgoJava_1.3.0_x64-setup.exe.sig`,
      sizeBytes: null,
    },
    "windows-msi": {
      kind: "windows-msi",
      name: "AlgoJava_1.3.0_x64_en-US.msi",
      url: `${V130_BASE}/AlgoJava_1.3.0_x64_en-US.msi`,
      signatureUrl: `${V130_BASE}/AlgoJava_1.3.0_x64_en-US.msi.sig`,
      sizeBytes: null,
    },
    "linux-appimage": {
      kind: "linux-appimage",
      name: "AlgoJava_1.3.0_amd64.AppImage",
      url: `${V130_BASE}/AlgoJava_1.3.0_amd64.AppImage`,
      signatureUrl: `${V130_BASE}/AlgoJava_1.3.0_amd64.AppImage.sig`,
      sizeBytes: null,
    },
    "linux-deb": {
      kind: "linux-deb",
      name: "AlgoJava_1.3.0_amd64.deb",
      url: `${V130_BASE}/AlgoJava_1.3.0_amd64.deb`,
      signatureUrl: `${V130_BASE}/AlgoJava_1.3.0_amd64.deb.sig`,
      sizeBytes: null,
    },
    "linux-rpm": {
      kind: "linux-rpm",
      name: "AlgoJava-1.3.0-1.x86_64.rpm",
      url: `${V130_BASE}/AlgoJava-1.3.0-1.x86_64.rpm`,
      signatureUrl: `${V130_BASE}/AlgoJava-1.3.0-1.x86_64.rpm.sig`,
      sizeBytes: null,
    },
    "macos-dmg": {
      kind: "macos-dmg",
      name: "AlgoJava_1.3.0_universal.dmg",
      url: `${V130_BASE}/AlgoJava_1.3.0_universal.dmg`,
      signatureUrl: null,
      sizeBytes: null,
    },
  },
};
