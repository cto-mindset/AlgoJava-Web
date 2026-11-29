import type { NormalizedRelease } from "@/types/release";

const V120_BASE =
  "https://github.com/cto-mindset/algojava-releases/releases/download/v1.2.0";

export const FALLBACK_RELEASE: NormalizedRelease = {
  version: "1.2.0",
  tag: "v1.2.0",
  publishedAt: "2026-11-29T06:29:38Z",
  releaseUrl:
    "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.2.0",
  checksumsUrl: `${V120_BASE}/SHA256SUMS.txt`,
  source: "fallback",
  assets: {
    "windows-nsis": {
      kind: "windows-nsis",
      name: "AlgoJava_1.2.0_x64-setup.exe",
      url: `${V120_BASE}/AlgoJava_1.2.0_x64-setup.exe`,
      signatureUrl: `${V120_BASE}/AlgoJava_1.2.0_x64-setup.exe.sig`,
      sizeBytes: null,
    },
    "windows-msi": {
      kind: "windows-msi",
      name: "AlgoJava_1.2.0_x64_en-US.msi",
      url: `${V120_BASE}/AlgoJava_1.2.0_x64_en-US.msi`,
      signatureUrl: `${V120_BASE}/AlgoJava_1.2.0_x64_en-US.msi.sig`,
      sizeBytes: null,
    },
    "linux-appimage": {
      kind: "linux-appimage",
      name: "AlgoJava_1.2.0_amd64.AppImage",
      url: `${V120_BASE}/AlgoJava_1.2.0_amd64.AppImage`,
      signatureUrl: `${V120_BASE}/AlgoJava_1.2.0_amd64.AppImage.sig`,
      sizeBytes: null,
    },
    "linux-deb": {
      kind: "linux-deb",
      name: "AlgoJava_1.2.0_amd64.deb",
      url: `${V120_BASE}/AlgoJava_1.2.0_amd64.deb`,
      signatureUrl: `${V120_BASE}/AlgoJava_1.2.0_amd64.deb.sig`,
      sizeBytes: null,
    },
    "linux-rpm": {
      kind: "linux-rpm",
      name: "AlgoJava-1.2.0-1.x86_64.rpm",
      url: `${V120_BASE}/AlgoJava-1.2.0-1.x86_64.rpm`,
      signatureUrl: `${V120_BASE}/AlgoJava-1.2.0-1.x86_64.rpm.sig`,
      sizeBytes: null,
    },
  },
};
