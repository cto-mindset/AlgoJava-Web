// Cross-platform downloads page with OS quick-jump navigation, colored spotlight cards, and SHA-256 verification.
import { Link } from "react-router";
import {
  IconAlertTriangle,
  IconBrandApple,
  IconBrandGithub,
  IconBrandWindows,
  IconCheck,
  IconCoffee,
  IconDownload,
  IconExternalLink,
  IconFileCertificate,
  IconShieldCheck,
  IconTerminal2,
} from "@tabler/icons-react";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { CopyButton } from "@/components/shared/CopyButton";
import { MicrosoftStoreBadge } from "@/components/shared/MicrosoftStoreBadge";
import {
  SNAP_INSTALL_CMD,
  SnapStoreBadge,
} from "@/components/shared/SnapStoreBadge";
import { useTranslation } from "@/lib/i18n";
import { formatBytes, useLatestRelease } from "@/lib/releaseClient";
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";
import type { ReleaseAssetInfo } from "@/types/release";

const MAC_XATTR_CMD = "xattr -cr /Applications/AlgoJava.app";

export function DownloadPage() {
  const { language, t } = useTranslation();
  const { release } = useLatestRelease();

  const formattedDate = new Date(release.publishedAt).toLocaleDateString(
    language === "uz" ? "uz-UZ" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  const windowsAssets: Array<{
    asset: ReleaseAssetInfo;
    title: string;
    desc: string;
    recommended?: boolean;
  }> = [];

  if (release.assets["windows-nsis"]) {
    windowsAssets.push({
      asset: release.assets["windows-nsis"],
      title: t("home.quickDownload.nsisTitle"),
      desc: t("home.quickDownload.nsisDesc"),
      recommended: true,
    });
  }
  if (release.assets["windows-msi"]) {
    windowsAssets.push({
      asset: release.assets["windows-msi"],
      title: t("home.quickDownload.msiTitle"),
      desc: t("home.quickDownload.msiDesc"),
    });
  }

  const linuxAssets: Array<{
    asset: ReleaseAssetInfo;
    title: string;
    desc: string;
    recommended?: boolean;
    glow: string;
    spot: string;
    border: string;
  }> = [];

  if (release.assets["linux-appimage"]) {
    linuxAssets.push({
      asset: release.assets["linux-appimage"],
      title: t("home.quickDownload.appImageTitle"),
      desc: t("home.quickDownload.appImageDesc"),
      recommended: true,
      glow: "rgba(249, 115, 22, 0.42)",
      spot: "rgba(249, 115, 22, 0.16)",
      border: "rgba(249, 115, 22, 0.5)",
    });
  }
  if (release.assets["linux-deb"]) {
    linuxAssets.push({
      asset: release.assets["linux-deb"],
      title: t("home.quickDownload.debTitle"),
      desc: t("home.quickDownload.debDesc"),
      glow: "rgba(56, 189, 248, 0.34)",
      spot: "rgba(56, 189, 248, 0.14)",
      border: "rgba(56, 189, 248, 0.46)",
    });
  }
  if (release.assets["linux-rpm"]) {
    linuxAssets.push({
      asset: release.assets["linux-rpm"],
      title: t("home.quickDownload.rpmTitle"),
      desc: t("home.quickDownload.rpmDesc"),
      glow: "rgba(129, 140, 248, 0.34)",
      spot: "rgba(129, 140, 248, 0.14)",
      border: "rgba(129, 140, 248, 0.46)",
    });
  }

  const appImageName =
    release.assets["linux-appimage"]?.name ?? `AlgoJava_${release.version}_amd64.AppImage`;
  const debName =
    release.assets["linux-deb"]?.name ?? `AlgoJava_${release.version}_amd64.deb`;
  const rpmName =
    release.assets["linux-rpm"]?.name ?? `AlgoJava-${release.version}-1.x86_64.rpm`;
  const nsisName =
    release.assets["windows-nsis"]?.name ?? `AlgoJava_${release.version}_x64-setup.exe`;

  const linuxInstallCommands = `# Snap Store (includes OpenJDK 21)\n${SNAP_INSTALL_CMD}\n\n# AppImage (any distro)\nchmod +x ${appImageName}\n./${appImageName}\n\n# Debian / Ubuntu\nsudo apt install ./${debName}\n\n# Fedora / RHEL\nsudo dnf install ./${rpmName}`;

  const winVerifyCmd = `Get-FileHash .\\${nsisName} -Algorithm SHA256\n# Compare with SHA256SUMS.txt`;
  const linuxVerifyCmd = `# Linux\nsha256sum -c SHA256SUMS.txt --ignore-missing\n\n# macOS\nshasum -a 256 -c SHA256SUMS.txt --ignore-missing`;
  const macDmgAsset = release.assets["macos-dmg"];
  const macDmgSizeLabel = macDmgAsset ? formatBytes(macDmgAsset.sizeBytes) : null;

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      <div className="mx-auto max-w-[1100px] space-y-10 px-5 pb-14 pt-24">
        {/* Header */}
        <div className="algo-fade-up flex flex-col justify-between gap-5 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent-light)]">
                {release.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-medium text-[var(--status-success)]">
                <IconShieldCheck size={14} />
                <span>
                  {release.source === "live"
                    ? t("download.liveStatus")
                    : t("download.fallbackStatus")}
                </span>
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {t("download.releasedOn", { date: formattedDate })}
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-sans)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {t("download.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              {t("download.subtitle")}
            </p>

            {/* Quick-jump OS anchor pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href="#windows"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--status-info-border)] hover:text-[var(--text-primary)]"
              >
                <IconBrandWindows size={14} className="text-[var(--status-info)]" />
                <span>{t("common.windows")}</span>
              </a>
              <a
                href="#linux"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
              >
                <IconTerminal2 size={14} className="text-[var(--accent-light)]" />
                <span>{t("common.linux")}</span>
              </a>
              <a
                href="#macos"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <IconBrandApple size={14} />
                <span>{t("common.macos")}</span>
              </a>
              <a
                href="#verify"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--status-success-border)] hover:text-[var(--text-primary)]"
              >
                <IconFileCertificate size={14} className="text-[var(--status-success)]" />
                <span>SHA-256</span>
              </a>
            </div>
          </div>

          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
          >
            <IconBrandGithub size={16} />
            <span>{t("common.viewAllReleases")}</span>
          </a>
        </div>

        {/* Windows Downloads */}
        <section id="windows" className="algo-fade-up scroll-mt-24 space-y-4" style={{ animationDelay: "60ms" }}>
          <div className="flex items-center gap-2.5">
            <IconBrandWindows size={22} className="text-[var(--status-info)]" />
            <h2 className="font-[family-name:var(--font-sans)] text-xl font-bold text-[var(--text-primary)]">
              {t("download.windowsSection")}
            </h2>
          </div>

          <div
            onMouseMove={handleCardSpotlight}
            style={buildCardGlowStyle(
              "rgba(56, 189, 248, 0.36)",
              "rgba(56, 189, 248, 0.14)",
              "rgba(56, 189, 248, 0.48)"
            )}
            className="algo-surface algo-interactive-card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--status-info) 50%, transparent 100%)",
              }}
            />
            <div className="relative z-10 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                  {t("download.msStoreCardTitle")}
                </h3>
                <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                  {t("home.quickDownload.msStoreBadge")}
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t("download.msStoreCardDesc")}
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <MicrosoftStoreBadge />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {windowsAssets.map(({ asset, title, desc, recommended }) => {
              const sizeLabel = formatBytes(asset.sizeBytes);
              return (
                <div
                  key={asset.kind}
                  onMouseMove={handleCardSpotlight}
                  style={
                    recommended
                      ? buildCardGlowStyle(
                          "rgba(249, 115, 22, 0.42)",
                          "rgba(249, 115, 22, 0.16)",
                          "rgba(249, 115, 22, 0.5)"
                        )
                      : buildCardGlowStyle(
                          "rgba(56, 189, 248, 0.32)",
                          "rgba(56, 189, 248, 0.13)",
                          "rgba(56, 189, 248, 0.45)"
                        )
                  }
                  className="algo-surface algo-interactive-card flex flex-col justify-between p-6"
                >
                  {recommended && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, var(--accent-primary) 50%, transparent 100%)",
                      }}
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {title}
                      </h3>
                      {recommended && (
                        <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                          {t("common.recommended")}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <code className="truncate">{asset.name}</code>
                      {sizeLabel && <span className="algo-tabular shrink-0">{sizeLabel}</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={asset.url}
                        className={`inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold ${
                          recommended
                            ? "algo-cta-gradient"
                            : "border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <IconDownload size={15} />
                        <span>{t("download.downloadBtn")}</span>
                      </a>
                      {asset.signatureUrl && (
                        <a
                          href={asset.signatureUrl}
                          className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-default)] hover:text-[var(--text-primary)]"
                        >
                          <IconFileCertificate size={14} />
                          <span>{t("common.signatureFile")}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Linux Downloads */}
        <section id="linux" className="algo-fade-up scroll-mt-24 space-y-4" style={{ animationDelay: "120ms" }}>
          <div className="flex items-center gap-2.5">
            <IconTerminal2 size={22} className="text-[var(--accent-light)]" />
            <h2 className="font-[family-name:var(--font-sans)] text-xl font-bold text-[var(--text-primary)]">
              {t("download.linuxSection")}
            </h2>
          </div>

          <div
            onMouseMove={handleCardSpotlight}
            style={buildCardGlowStyle(
              "rgba(249, 115, 22, 0.4)",
              "rgba(249, 115, 22, 0.16)",
              "rgba(249, 115, 22, 0.5)"
            )}
            className="algo-surface algo-interactive-card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--accent-primary) 50%, transparent 100%)",
              }}
            />
            <div className="relative z-10 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                  {t("download.snapStoreCardTitle")}
                </h3>
                <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                  {t("home.quickDownload.snapBadge")}
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t("download.snapStoreCardDesc")}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-input)] px-3 py-1.5">
                <code className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]">
                  {SNAP_INSTALL_CMD}
                </code>
                <CopyButton text={SNAP_INSTALL_CMD} />
              </div>
              <SnapStoreBadge />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {linuxAssets.map(({ asset, title, desc, recommended, glow, spot, border }) => {
              const sizeLabel = formatBytes(asset.sizeBytes);
              return (
                <div
                  key={asset.kind}
                  onMouseMove={handleCardSpotlight}
                  style={buildCardGlowStyle(glow, spot, border)}
                  className="algo-surface algo-interactive-card flex flex-col justify-between p-5"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {title}
                      </h3>
                      {recommended && (
                        <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                          {t("common.recommended")}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <code className="truncate">{asset.name}</code>
                      {sizeLabel && <span className="algo-tabular shrink-0">{sizeLabel}</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={asset.url}
                        className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3.5 py-2 text-xs font-semibold ${
                          recommended
                            ? "algo-cta-gradient"
                            : "border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <IconDownload size={14} />
                        <span>{t("download.downloadBtn")}</span>
                      </a>
                      {asset.signatureUrl && (
                        <a
                          href={asset.signatureUrl}
                          className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <IconFileCertificate size={14} />
                          <span>.sig</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <CodeBlock label={t("download.linuxTipTitle")} code={linuxInstallCommands} />
        </section>

        {/* macOS Downloads */}
        <section id="macos" className="algo-fade-up scroll-mt-24 space-y-4" style={{ animationDelay: "180ms" }}>
          <div className="flex items-center gap-2.5">
            <IconBrandApple size={22} className="text-[var(--text-primary)]" />
            <h2 className="font-[family-name:var(--font-sans)] text-xl font-bold text-[var(--text-primary)]">
              {t("download.macosSection")}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div
              onMouseMove={handleCardSpotlight}
              style={buildCardGlowStyle(
                "rgba(249, 115, 22, 0.38)",
                "rgba(249, 115, 22, 0.14)",
                "rgba(249, 115, 22, 0.48)"
              )}
              className="algo-surface algo-interactive-card flex flex-col justify-between p-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("home.quickDownload.macDmgTitle")}
                  </h3>
                  <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                    {t("home.quickDownload.macDmgBadge")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {macDmgAsset
                    ? t("home.quickDownload.macDmgDesc")
                    : t("download.macFallbackDesc")}
                </p>
              </div>

              <div className="relative z-10 mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                {macDmgAsset ? (
                  <>
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <code className="truncate">{macDmgAsset.name}</code>
                      {macDmgSizeLabel && (
                        <span className="algo-tabular shrink-0">{macDmgSizeLabel}</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={macDmgAsset.url}
                        className="algo-cta-gradient inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
                      >
                        <IconDownload size={15} />
                        <span>{t("download.downloadBtn")}</span>
                      </a>
                    </div>
                  </>
                ) : (
                  <a
                    href={release.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <IconExternalLink size={15} />
                    <span>{t("download.macFallbackBtn")}</span>
                  </a>
                )}
              </div>
            </div>

            <div
              onMouseMove={handleCardSpotlight}
              style={buildCardGlowStyle(
                "rgba(245, 158, 11, 0.36)",
                "rgba(245, 158, 11, 0.14)",
                "rgba(245, 158, 11, 0.5)"
              )}
              className="algo-surface algo-interactive-card flex flex-col justify-between border-[var(--status-warning-border)] p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, var(--status-warning) 50%, transparent 100%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <IconAlertTriangle size={18} className="text-[var(--status-warning)]" />
                    <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                      {t("download.macAdhocTitle")}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--status-warning-border)] bg-[var(--status-warning-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-warning)]">
                    {t("download.macAdhocBadge")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t("download.macAdhocBody")}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <li>{t("download.macAdhocStep1")}</li>
                  <li>{t("download.macAdhocStep2")}</li>
                  <li>{t("download.macAdhocStep3")}</li>
                </ul>
              </div>

              <div className="relative z-10 mt-4">
                <CodeBlock label={t("download.macAdhocCmdLabel")} code={MAC_XATTR_CMD} />
              </div>
            </div>
          </div>
        </section>

        {/* SHA-256 Verification */}
        <section
          id="verify"
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(34, 197, 94, 0.34)",
            "rgba(34, 197, 94, 0.13)",
            "rgba(34, 197, 94, 0.45)"
          )}
          className="algo-surface algo-interactive-card scroll-mt-24 space-y-5 p-6"
        >
          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-sans)] text-xl font-bold text-[var(--text-primary)]">
                {t("download.verifyTitle")}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t("download.verifyBody")}
              </p>
            </div>
            <a
              href={release.checksumsUrl}
              className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <IconFileCertificate size={15} className="text-[var(--accent-light)]" />
              <span>{t("download.downloadChecksums")}</span>
            </a>
          </div>

          <div className="relative z-10 grid gap-4 md:grid-cols-2">
            <CodeBlock label={t("download.powershellCmdLabel")} code={winVerifyCmd} />
            <CodeBlock label={t("download.bashCmdLabel")} code={linuxVerifyCmd} />
          </div>
        </section>

        {/* System Requirements */}
        <section
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(34, 197, 94, 0.3)",
            "rgba(34, 197, 94, 0.12)",
            "rgba(34, 197, 94, 0.4)"
          )}
          className="algo-surface algo-interactive-card p-6"
        >
          <div className="relative z-10 flex items-center justify-between gap-4">
            <h2 className="font-[family-name:var(--font-sans)] text-xl font-bold text-[var(--text-primary)]">
              {t("download.requirementsTitle")}
            </h2>
            <Link
              to="/docs/jdk"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-light)] hover:underline"
            >
              <IconCoffee size={15} />
              <span>{t("nav.jdkGuide")}</span>
            </Link>
          </div>

          <ul className="relative z-10 mt-4 grid gap-2.5 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
            {[
              t("download.reqOsWin"),
              t("download.reqOsLinux"),
              t("download.reqOsMac"),
              t("download.reqJdk"),
              t("download.reqDisk"),
            ].map((req) => (
              <li
                key={req}
                className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-secondary)]/60 p-3"
              >
                <IconCheck size={16} className="mt-0.5 shrink-0 text-[var(--status-success)]" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
