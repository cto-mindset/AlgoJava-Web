import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  IconAlertTriangle,
  IconArrowRight,
  IconBolt,
  IconBook,
  IconBrandApple,
  IconBrandGithub,
  IconBrandTelegram,
  IconBrandWindows,
  IconBug,
  IconChartBar,
  IconChevronDown,
  IconCode,
  IconCoffee,
  IconDownload,
  IconFlask,
  IconGitCompare,
  IconLanguage,
  IconShieldCheck,
  IconSparkles,
  IconTerminal2,
} from "@tabler/icons-react";
import { CopyButton } from "@/components/shared/CopyButton";
import { MicrosoftStoreBadge } from "@/components/shared/MicrosoftStoreBadge";
import {
  SNAP_INSTALL_CMD,
  SnapStoreBadge,
} from "@/components/shared/SnapStoreBadge";
import { TopicIcon } from "@/components/shared/TopicIcon";
import { CURRICULUM_TOPICS } from "@/data/topics";
import { useTranslation } from "@/lib/i18n";
import { detectClientOs } from "@/lib/osDetect";
import { formatBytes, useLatestRelease } from "@/lib/releaseClient";
import { useTheme } from "@/lib/theme";

const MAC_XATTR_CMD = "xattr -cr /Applications/AlgoJava.app";

export function HomePage() {
  const { language, t } = useTranslation();
  const { theme } = useTheme();
  const { release } = useLatestRelease();
  const clientOs = useMemo(() => detectClientOs(), []);
  const [downloadTab, setDownloadTab] = useState<"windows" | "linux" | "macos">(
    clientOs === "macos" ? "macos" : clientOs === "linux" ? "linux" : "windows"
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const primaryDownload = useMemo(() => {
    const nsis = release.assets["windows-nsis"];
    const appImage = release.assets["linux-appimage"];
    const macDmg = release.assets["macos-dmg"];
    if (clientOs === "macos" && macDmg) {
      return {
        label: t("home.ctaDownloadMacos"),
        href: macDmg.url,
        meta: formatBytes(macDmg.sizeBytes) ?? ".dmg",
        icon: "macos" as const,
      };
    }
    if (clientOs === "linux" && appImage) {
      return {
        label: t("home.ctaDownloadLinux"),
        href: appImage.url,
        meta: formatBytes(appImage.sizeBytes) ?? ".AppImage",
        icon: "linux" as const,
      };
    }
    if (clientOs === "windows" && nsis) {
      return {
        label: t("home.ctaDownloadWindows"),
        href: nsis.url,
        meta: formatBytes(nsis.sizeBytes) ?? ".exe",
        icon: "windows" as const,
      };
    }
    return {
      label: t("home.ctaDownloadDefault", { version: release.tag }),
      href: nsis?.url ?? release.releaseUrl,
      meta: release.tag,
      icon: "default" as const,
    };
  }, [clientOs, release, t]);

  const featureCards = [
    {
      icon: IconCoffee,
      accent: "var(--accent-light)",
      title: t("home.features.localJdkTitle"),
      body: t("home.features.localJdkBody"),
    },
    {
      icon: IconCode,
      accent: "var(--accent-crimson)",
      title: t("home.features.editorTitle"),
      body: t("home.features.editorBody"),
    },
    {
      icon: IconTerminal2,
      accent: "var(--status-info)",
      title: t("home.features.scratchpadTitle"),
      body: t("home.features.scratchpadBody"),
    },
    {
      icon: IconGitCompare,
      accent: "var(--accent-light)",
      title: t("home.features.compareTitle"),
      body: t("home.features.compareBody"),
    },
    {
      icon: IconFlask,
      accent: "var(--status-success)",
      title: t("home.features.customRunnerTitle"),
      body: t("home.features.customRunnerBody"),
    },
    {
      icon: IconBolt,
      accent: "var(--status-warning)",
      title: t("home.features.autoImportsTitle"),
      body: t("home.features.autoImportsBody"),
    },
    {
      icon: IconLanguage,
      accent: "var(--status-info)",
      title: t("home.features.bilingualTitle"),
      body: t("home.features.bilingualBody"),
    },
    {
      icon: IconChartBar,
      accent: "var(--accent-crimson)",
      title: t("home.features.analyticsTitle"),
      body: t("home.features.analyticsBody"),
    },
    {
      icon: IconShieldCheck,
      accent: "var(--status-success)",
      title: t("home.features.updatesTitle"),
      body: t("home.features.updatesBody"),
    },
  ];

  const faqItems = [
    { q: t("home.faq.q1"), a: t("home.faq.a1") },
    { q: t("home.faq.q2"), a: t("home.faq.a2") },
    { q: t("home.faq.q3"), a: t("home.faq.a3") },
    { q: t("home.faq.q4"), a: t("home.faq.a4") },
    { q: t("home.faq.q5"), a: t("home.faq.a5") },
    { q: t("home.faq.q6"), a: t("home.faq.a6") },
  ];

  const nsisAsset = release.assets["windows-nsis"];
  const msiAsset = release.assets["windows-msi"];
  const appImageAsset = release.assets["linux-appimage"];
  const debAsset = release.assets["linux-deb"];
  const rpmAsset = release.assets["linux-rpm"];
  const macDmgAsset = release.assets["macos-dmg"];

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-14 md:pt-20">
        <div
          aria-hidden="true"
          className="algo-hero-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-success)]">
              <IconShieldCheck size={14} />
              <span>{t("home.badgeOffline")}</span>
            </span>
            <Link
              to="/changelog"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-light)] transition hover:brightness-110"
            >
              <IconSparkles size={13} />
              <span>{t("home.badgeVersion", { version: release.tag })}</span>
            </Link>
          </div>

          <h1 className="font-[family-name:var(--font-sans)] text-4xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {t("home.heroTitleLead")}{" "}
            <span className="algo-accent-text block sm:inline">
              {t("home.heroTitleAccent")}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {t("home.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={primaryDownload.href}
              className="algo-cta-gradient inline-flex items-center gap-2.5 rounded-[var(--radius-md)] px-6 py-3.5 text-sm font-semibold transition"
            >
              {primaryDownload.icon === "windows" ? (
                <IconBrandWindows size={19} />
              ) : primaryDownload.icon === "linux" ? (
                <IconTerminal2 size={19} />
              ) : primaryDownload.icon === "macos" ? (
                <IconBrandApple size={19} />
              ) : (
                <IconDownload size={19} />
              )}
              <span>{primaryDownload.label}</span>
              <span className="rounded bg-black/20 px-1.5 py-0.5 text-[11px] font-medium">
                {primaryDownload.meta}
              </span>
            </a>

            <Link
              to="/download"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
            >
              <span>{t("home.ctaAllPlatforms")}</span>
              <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <MicrosoftStoreBadge size="sm" />
            <SnapStoreBadge size="sm" />
          </div>

          <div className="mt-4">
            <Link
              to="/docs/jdk"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--accent-light)]"
            >
              <IconBook size={14} />
              <span>{t("home.ctaJdkGuide")}</span>
            </Link>
          </div>
        </div>

        {/* Product Screenshot Stage */}
        <div className="relative z-10 mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-lg)]">
            <img
              src={
                theme === "light"
                  ? "/images/project_image_light.png"
                  : "/images/project_image.png"
              }
              alt={t("home.screenshotAlt")}
              className="w-full rounded-[calc(var(--radius-xl)-6px)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {[
            {
              value: t("home.metrics.problemsValue"),
              label: t("home.metrics.problemsLabel"),
            },
            {
              value: t("home.metrics.topicsValue"),
              label: t("home.metrics.topicsLabel"),
            },
            {
              value: t("home.metrics.testsValue"),
              label: t("home.metrics.testsLabel"),
            },
            {
              value: t("home.metrics.offlineValue"),
              label: t("home.metrics.offlineLabel"),
            },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="algo-tabular algo-accent-text font-[family-name:var(--font-sans)] text-3xl font-bold sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section className="mx-auto max-w-[1200px] px-5 py-18">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            {t("home.features.eyebrow")}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {t("home.features.title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t("home.features.subtitle")}
          </p>
        </div>

        {/* v1.4.5 Release Spotlight Strip */}
        <div className="algo-surface-elevated mt-8 flex flex-col justify-between gap-4 border-[var(--accent-border)]/70 p-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-light)]">
              <IconSparkles size={13} />
              <span>{t("home.features.spotlightLabel")}</span>
            </span>
            {[
              t("home.features.spotlightTag1"),
              t("home.features.spotlightTag2"),
              t("home.features.spotlightTag3"),
              t("home.features.spotlightTag4"),
            ].map((tagLabel) => (
              <span
                key={tagLabel}
                className="rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
              >
                {tagLabel}
              </span>
            ))}
          </div>

          <Link
            to="/changelog"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--accent-light)] hover:underline"
          >
            <span>{t("home.features.spotlightLink")}</span>
            <IconArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="algo-surface p-6">
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)]"
                  style={{ color: feat.accent }}
                >
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-sans)] text-lg font-semibold text-[var(--text-primary)]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {feat.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10-TOPIC CURRICULUM OVERVIEW */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-18">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                {t("home.curriculum.eyebrow")}
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                {t("home.curriculum.title")}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
                {t("home.curriculum.subtitle")}
              </p>
            </div>
            <p className="max-w-sm text-xs text-[var(--text-muted)]">
              {t("home.curriculum.note")}
            </p>
          </div>

          <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {CURRICULUM_TOPICS.map((topic) => {
              const copy = language === "uz" ? topic.uz : topic.en;
              return (
                <div
                  key={topic.id}
                  className="algo-surface flex flex-col justify-between p-4 transition hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
                        style={{ color: topic.accentColor }}
                      >
                        <TopicIcon name={topic.icon} size={17} />
                      </div>
                      <span className="algo-tabular rounded-full border border-[var(--border-default)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                        {t("common.problemsCount", { count: topic.totalProblems })}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                      {copy.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {copy.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--status-success)]">
                      {topic.easyCount} {t("common.easy")}
                    </span>
                    <span>·</span>
                    <span className="text-[var(--status-warning)]">
                      {topic.mediumCount} {t("common.medium")}
                    </span>
                    <span>·</span>
                    <span className="text-[var(--status-info)]">
                      {topic.hardCount} {t("common.hard")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK CROSS-PLATFORM DOWNLOAD */}
      <section className="mx-auto max-w-[1200px] px-5 py-18">
        <div className="algo-surface p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                {t("home.quickDownload.eyebrow")}
              </span>
              <h2 className="mt-1.5 font-[family-name:var(--font-sans)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t("home.quickDownload.title")}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                {t("home.quickDownload.subtitle")}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Operating system downloads"
              className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-input)] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={downloadTab === "windows"}
                onClick={() => setDownloadTab("windows")}
                className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
                  downloadTab === "windows"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <IconBrandWindows size={16} />
                <span>{t("common.windows")}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={downloadTab === "linux"}
                onClick={() => setDownloadTab("linux")}
                className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
                  downloadTab === "linux"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <IconTerminal2 size={16} />
                <span>{t("common.linux")}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={downloadTab === "macos"}
                onClick={() => setDownloadTab("macos")}
                className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
                  downloadTab === "macos"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <IconBrandApple size={16} />
                <span>{t("common.macos")}</span>
              </button>
            </div>
          </div>

          {downloadTab === "windows" ? (
            <div className="mt-7 space-y-4">
              <div className="algo-surface-elevated flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                      {t("home.quickDownload.msStoreTitle")}
                    </h3>
                    <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                      {t("home.quickDownload.msStoreBadge")}
                    </span>
                  </div>
                  <p className="max-w-xl text-sm text-[var(--text-secondary)]">
                    {t("home.quickDownload.msStoreDesc")}
                  </p>
                </div>

                <MicrosoftStoreBadge size="sm" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {nsisAsset && (
                  <div className="algo-surface-elevated flex flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                          {t("home.quickDownload.nsisTitle")}
                        </h3>
                        <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                          {t("common.recommended")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.nsisDesc")}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <code className="truncate text-xs text-[var(--text-muted)]">
                        {nsisAsset.name}
                      </code>
                      <a
                        href={nsisAsset.url}
                        className="algo-cta-gradient inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
                      >
                        <IconDownload size={14} />
                        <span>{t("download.downloadBtn")}</span>
                      </a>
                    </div>
                  </div>
                )}

                {msiAsset && (
                  <div className="algo-surface-elevated flex flex-col justify-between p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.msiTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.msiDesc")}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <code className="truncate text-xs text-[var(--text-muted)]">
                        {msiAsset.name}
                      </code>
                      <a
                        href={msiAsset.url}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                      >
                        <IconDownload size={14} />
                        <span>{t("download.downloadBtn")}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : downloadTab === "linux" ? (
            <div className="mt-7 space-y-4">
              <div className="algo-surface-elevated flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                      {t("home.quickDownload.snapTitle")}
                    </h3>
                    <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                      {t("home.quickDownload.snapBadge")}
                    </span>
                  </div>
                  <p className="max-w-xl text-sm text-[var(--text-secondary)]">
                    {t("home.quickDownload.snapDesc")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-input)] px-3 py-1.5">
                    <code className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]">
                      {SNAP_INSTALL_CMD}
                    </code>
                    <CopyButton text={SNAP_INSTALL_CMD} />
                  </div>
                  <SnapStoreBadge size="sm" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {appImageAsset && (
                  <div className="algo-surface-elevated flex flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                          {t("home.quickDownload.appImageTitle")}
                        </h3>
                        <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                          {t("common.recommended")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.appImageDesc")}
                      </p>
                    </div>
                    <a
                      href={appImageAsset.url}
                      className="algo-cta-gradient mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
                    >
                      <IconDownload size={14} />
                      <span>{appImageAsset.name}</span>
                    </a>
                  </div>
                )}

                {debAsset && (
                  <div className="algo-surface-elevated flex flex-col justify-between p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.debTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.debDesc")}
                      </p>
                    </div>
                    <a
                      href={debAsset.url}
                      className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <IconDownload size={14} />
                      <span>{debAsset.name}</span>
                    </a>
                  </div>
                )}

                {rpmAsset && (
                  <div className="algo-surface-elevated flex flex-col justify-between p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.rpmTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.rpmDesc")}
                      </p>
                    </div>
                    <a
                      href={rpmAsset.url}
                      className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <IconDownload size={14} />
                      <span>{rpmAsset.name}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 space-y-4">
              <div className="algo-surface-elevated flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                      {t("home.quickDownload.macDmgTitle")}
                    </h3>
                    <span className="rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                      {t("home.quickDownload.macDmgBadge")}
                    </span>
                  </div>
                  <p className="max-w-xl text-sm text-[var(--text-secondary)]">
                    {t("home.quickDownload.macDmgDesc")}
                  </p>
                </div>

                {macDmgAsset ? (
                  <a
                    href={macDmgAsset.url}
                    className="algo-cta-gradient inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-4 py-2.5 text-xs font-semibold"
                  >
                    <IconDownload size={14} />
                    <span>{macDmgAsset.name}</span>
                  </a>
                ) : (
                  <a
                    href={release.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <IconDownload size={14} />
                    <span>{t("home.quickDownload.macFallbackBtn")}</span>
                  </a>
                )}
              </div>

              <div className="algo-surface-elevated flex flex-col justify-between gap-4 border-[var(--status-warning-border)] p-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <IconAlertTriangle size={16} className="text-[var(--status-warning)]" />
                    <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                      {t("home.quickDownload.macAdhocTitle")}
                    </h3>
                    <span className="rounded-full border border-[var(--status-warning-border)] bg-[var(--status-warning-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-warning)]">
                      {t("home.quickDownload.macAdhocBadge")}
                    </span>
                  </div>
                  <p className="max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t("home.quickDownload.macAdhocDesc")}
                  </p>
                  <Link
                    to="/download#macos"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-light)] hover:underline"
                  >
                    <span>{t("home.quickDownload.macAdhocLink")}</span>
                    <IconArrowRight size={13} />
                  </Link>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-input)] px-3 py-2">
                  <code className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]">
                    {MAC_XATTR_CMD}
                  </code>
                  <CopyButton text={MAC_XATTR_CMD} />
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)]">
            <Link
              to="/download"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-light)] hover:underline"
            >
              <span>{t("home.ctaAllPlatforms")}</span>
              <IconArrowRight size={14} />
            </Link>
            <Link
              to="/docs/jdk"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <IconCoffee size={14} />
              <span>{t("home.ctaJdkGuide")}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-[900px] px-5 pb-18">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            {t("home.faq.eyebrow")}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)]">
            {t("home.faq.title")}
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className="algo-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {item.q}
                  </span>
                  <IconChevronDown
                    size={18}
                    className={`shrink-0 text-[var(--text-muted)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section className="mx-auto max-w-[1200px] px-5 pb-20">
        <div className="algo-surface relative overflow-hidden p-8 text-center sm:p-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            {t("home.community.eyebrow")}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-sans)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t("home.community.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t("home.community.body")}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://t.me/dylanlabs"
              target="_blank"
              rel="noopener noreferrer"
              className="algo-cta-gradient inline-flex items-center gap-2 rounded-[var(--radius-md)] px-5 py-2.5 text-sm font-semibold"
            >
              <IconBrandTelegram size={17} />
              <span>{t("home.community.ctaChannel")}</span>
            </a>
            <a
              href="https://t.me/dylanlabs_community"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <IconBrandTelegram size={17} className="text-[var(--status-info)]" />
              <span>{t("home.community.ctaGroup")}</span>
            </a>
            <a
              href="https://github.com/cto-mindset/algojava-releases/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <IconBug size={17} />
              <span>{t("home.community.ctaIssues")}</span>
            </a>
            <a
              href="https://github.com/cto-mindset/algojava-releases"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <IconBrandGithub size={17} />
              <span>algojava-releases</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
