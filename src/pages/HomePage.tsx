import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  IconAlertTriangle,
  IconArrowRight,
  IconBrandApple,
  IconBrandGithub,
  IconBrandTelegram,
  IconBrandWindows,
  IconBug,
  IconChevronDown,
  IconCoffee,
  IconDownload,
  IconLayersSubtract,
  IconNetwork,
  IconRocket,
  IconRoute,
  IconShieldCheck,
  IconSparkles,
  IconTerminal2,
  IconTrophy,
} from "@tabler/icons-react";
import { HeroBentoSection } from "@/components/home/HeroBentoSection";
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
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";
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
  const [showcaseView, setShowcaseView] = useState<"solver" | "dashboard">("solver");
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

  const faqItems = [
    { q: t("home.faq.q1"), a: t("home.faq.a1") },
    { q: t("home.faq.q2"), a: t("home.faq.a2") },
    { q: t("home.faq.q3"), a: t("home.faq.a3") },
    { q: t("home.faq.q4"), a: t("home.faq.a4") },
    { q: t("home.faq.q5"), a: t("home.faq.a5") },
    { q: t("home.faq.q6"), a: t("home.faq.a6") },
  ];

  const showcaseImageSrc =
    showcaseView === "solver"
      ? theme === "light"
        ? "/images/problem_page_image_light.png"
        : "/images/problem_page_image.png"
      : theme === "light"
      ? "/images/project_image_light.png"
      : "/images/project_image.png";

  const nsisAsset = release.assets["windows-nsis"];
  const msiAsset = release.assets["windows-msi"];
  const appImageAsset = release.assets["linux-appimage"];
  const debAsset = release.assets["linux-deb"];
  const rpmAsset = release.assets["linux-rpm"];
  const macDmgAsset = release.assets["macos-dmg"];

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      <img
        src={
          theme === "light"
            ? "/images/hero-dots-light.jpg"
            : "/images/hero-dots-dark.jpg"
        }
        alt=""
        aria-hidden="true"
        className="algo-dots-backdrop"
      />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-[1040px] px-5 pb-10 pt-28 md:pt-32">
        <img
          src="/images/hero-orbital-3d.png"
          alt=""
          aria-hidden="true"
          className="algo-orbital-3d"
        />

        <div className="algo-fade-up relative z-10 mx-auto max-w-[680px] text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--status-success)] backdrop-blur-sm">
              <IconShieldCheck size={13} />
              <span>{t("home.badgeOffline")}</span>
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <Link
              to="/changelog"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--accent-light)] backdrop-blur-sm transition hover:brightness-110"
            >
              <IconSparkles size={12} />
              <span>{t("home.badgeVersion", { version: release.tag })}</span>
            </Link>
          </div>

          <h1 className="font-[family-name:var(--font-sans)] text-[40px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[54px] lg:text-[62px]">
            {t("home.heroTitleLead")}
            <span className="algo-accent-text block">
              {t("home.heroTitleAccent")}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t("home.heroSubtitle")}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={primaryDownload.href}
              className="algo-cta-gradient inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold transition"
            >
              {primaryDownload.icon === "windows" ? (
                <IconBrandWindows size={18} />
              ) : primaryDownload.icon === "linux" ? (
                <IconTerminal2 size={18} />
              ) : primaryDownload.icon === "macos" ? (
                <IconBrandApple size={18} />
              ) : (
                <IconDownload size={18} />
              )}
              <span>{primaryDownload.label}</span>
              <span className="rounded bg-black/20 px-1.5 py-0.5 text-[11px] font-medium">
                {primaryDownload.meta}
              </span>
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)]/85 px-5 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
            >
              <span>{t("home.ctaExploreFeatures")}</span>
              <IconArrowRight size={15} />
            </a>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <IconBrandWindows size={14} />
            <IconBrandApple size={14} />
            <IconTerminal2 size={14} />
            <span>{t("home.availableDesktop")}</span>
          </div>
        </div>

        {/* Frameless Ember-Rimmed Desktop Studio Showcase */}
        <div
          style={{ animationDelay: "120ms" }}
          className="algo-fade-up relative z-10 mx-auto mt-11 max-w-[960px]"
        >
          <div className="algo-showcase-frame">
            <div className="overflow-hidden rounded-[15px] bg-[var(--bg-surface)]">
              <img
                src={showcaseImageSrc}
                alt={t("home.screenshotAlt")}
                className="block w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-3 flex justify-center">
            <div
              role="tablist"
              aria-label="Desktop workspace preview"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-0.5 backdrop-blur-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={showcaseView === "solver"}
                onClick={() => setShowcaseView("solver")}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  showcaseView === "solver"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t("home.showcaseSolverTab")}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseView === "dashboard"}
                onClick={() => setShowcaseView("dashboard")}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  showcaseView === "dashboard"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t("home.showcaseDashboardTab")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED 4-COLUMN STATS RIBBON */}
      <section className="algo-fade-up mx-auto mt-2 max-w-[960px] px-5" style={{ animationDelay: "180ms" }}>
        <div className="algo-stats-ribbon grid grid-cols-2 divide-y divide-[var(--border-subtle)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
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
            <div key={stat.label} className="px-5 py-5 text-center">
              <div className="algo-tabular font-[family-name:var(--font-sans)] text-[28px] font-bold leading-none text-[var(--accent-primary)] sm:text-[32px]">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5-CARD ASYMMETRIC BENTO */}
      <HeroBentoSection />

      {/* 14-TOPIC CURRICULUM OVERVIEW */}
      <section
        id="curriculum"
        className="scroll-mt-16 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-18"
      >
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                  {t("home.curriculum.eyebrow")}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-light)]">
                  <IconSparkles size={11} />
                  <span>{t("home.curriculum.newSectionCount")}</span>
                </span>
              </div>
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

          {/* Core 10 Tracks — balanced 5x2 grid */}
          <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {CURRICULUM_TOPICS.filter((topic) => !topic.isNew).map((topic) => {
              const copy = language === "uz" ? topic.uz : topic.en;
              return (
                <div
                  key={topic.id}
                  onMouseMove={handleCardSpotlight}
                  style={buildCardGlowStyle(
                    `${topic.accentColor}44`,
                    `${topic.accentColor}20`,
                    `${topic.accentColor}70`
                  )}
                  className="algo-surface algo-interactive-card flex flex-col justify-between p-4"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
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

                  <div className="relative z-10 mt-3 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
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

          {/* Dedicated Divider for 4 New v1.5.0 Data Structure Tracks */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </span>
              <IconSparkles size={14} className="text-[var(--accent-light)]" />
              <span>{t("home.curriculum.newSectionLabel")}</span>
            </div>
            <div
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-[var(--accent-border)]/70 via-[var(--border-subtle)] to-transparent sm:block"
            />
            <span className="algo-tabular rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-light)]">
              {t("home.curriculum.newSectionCount")}
            </span>
          </div>

          {/* 4 New v1.5.0 Spotlight Tracks — balanced 4x1 row */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CURRICULUM_TOPICS.filter((topic) => topic.isNew).map((topic) => {
              const copy = language === "uz" ? topic.uz : topic.en;
              return (
                <div
                  key={topic.id}
                  onMouseMove={handleCardSpotlight}
                  style={buildCardGlowStyle(
                    `${topic.accentColor}58`,
                    `${topic.accentColor}26`,
                    `${topic.accentColor}88`
                  )}
                  className="algo-surface algo-interactive-card group flex flex-col justify-between p-4.5"
                >
                  {/* Top glowing topic-colored specular beam */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${topic.accentColor} 50%, transparent 100%)`,
                    }}
                  />
                  {/* Subtle top-right ambient corner aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle, ${topic.accentColor}30 0%, transparent 72%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: topic.accentColor,
                          backgroundColor: `${topic.accentColor}16`,
                          borderColor: `${topic.accentColor}40`,
                        }}
                      >
                        <TopicIcon name={topic.icon} size={18} />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide"
                          style={{
                            color: topic.accentColor,
                            backgroundColor: `${topic.accentColor}18`,
                            borderColor: `${topic.accentColor}52`,
                          }}
                        >
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span
                              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                              style={{ backgroundColor: topic.accentColor }}
                            />
                            <span
                              className="relative inline-flex h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: topic.accentColor }}
                            />
                          </span>
                          <IconSparkles size={10} />
                          <span>{t("common.newBadge")}</span>
                        </span>
                        <span className="algo-tabular text-[10.5px] font-medium text-[var(--text-muted)]">
                          {t("common.problemsCount", { count: topic.totalProblems })}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3.5 font-[family-name:var(--font-sans)] text-[15px] font-semibold text-[var(--text-primary)]">
                      {copy.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {copy.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                    <div className="flex items-center gap-1.5">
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

                    {topic.typeChip && (
                      <code
                        className="shrink-0 rounded border px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-semibold"
                        style={{
                          color: topic.accentColor,
                          backgroundColor: `${topic.accentColor}12`,
                          borderColor: `${topic.accentColor}35`,
                        }}
                      >
                        {topic.typeChip}
                      </code>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Curated Study Plans Showcase */}
          <div className="mt-12 border-t border-[var(--border-subtle)] pt-10">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                  <IconRoute size={14} />
                  <span>{t("home.studyPlans.eyebrow")}</span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-sans)] text-2xl font-bold text-[var(--text-primary)]">
                  {t("home.studyPlans.title")}
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
                {t("home.studyPlans.subtitle")}
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  key: "bootcamp",
                  name: t("home.studyPlans.plan1Name"),
                  desc: t("home.studyPlans.plan1Desc"),
                  count: 30,
                  color: "#10b981",
                  icon: IconRocket,
                },
                {
                  key: "core-ds",
                  name: t("home.studyPlans.plan2Name"),
                  desc: t("home.studyPlans.plan2Desc"),
                  count: 40,
                  color: "#8b5cf6",
                  icon: IconLayersSubtract,
                },
                {
                  key: "top-75",
                  name: t("home.studyPlans.plan3Name"),
                  desc: t("home.studyPlans.plan3Desc"),
                  count: 75,
                  color: "#f97316",
                  icon: IconTrophy,
                },
                {
                  key: "graphs-dp",
                  name: t("home.studyPlans.plan4Name"),
                  desc: t("home.studyPlans.plan4Desc"),
                  count: 35,
                  color: "#6366f1",
                  icon: IconNetwork,
                },
              ].map((plan) => {
                const PlanIcon = plan.icon;
                return (
                  <div
                    key={plan.key}
                    onMouseMove={handleCardSpotlight}
                    style={buildCardGlowStyle(
                      `${plan.color}48`,
                      `${plan.color}22`,
                      `${plan.color}78`
                    )}
                    className="algo-surface algo-interactive-card group flex flex-col justify-between p-5"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, ${plan.color} 50%, transparent 100%)`,
                      }}
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105"
                          style={{
                            color: plan.color,
                            backgroundColor: `${plan.color}16`,
                            borderColor: `${plan.color}3c`,
                          }}
                        >
                          <PlanIcon size={18} />
                        </div>
                        <span className="algo-tabular rounded-full border border-[var(--border-default)] bg-[var(--bg-surface-secondary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                          {t("common.problemsCount", { count: plan.count })}
                        </span>
                      </div>
                      <h4 className="mt-3.5 font-[family-name:var(--font-sans)] text-[15px] font-semibold text-[var(--text-primary)]">
                        {plan.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {plan.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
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
                  <div
                    onMouseMove={handleCardSpotlight}
                    className="algo-surface-elevated algo-interactive-card flex flex-col justify-between p-5"
                  >
                    <div className="relative z-10">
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
                    <div className="relative z-10 mt-5 flex items-center justify-between gap-3">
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
                  <div
                    onMouseMove={handleCardSpotlight}
                    className="algo-surface-elevated algo-interactive-card flex flex-col justify-between p-5"
                  >
                    <div className="relative z-10">
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.msiTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.msiDesc")}
                      </p>
                    </div>
                    <div className="relative z-10 mt-5 flex items-center justify-between gap-3">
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
                  <div
                    onMouseMove={handleCardSpotlight}
                    className="algo-surface-elevated algo-interactive-card flex flex-col justify-between p-5"
                  >
                    <div className="relative z-10">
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
                      className="algo-cta-gradient relative z-10 mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
                    >
                      <IconDownload size={14} />
                      <span>{appImageAsset.name}</span>
                    </a>
                  </div>
                )}

                {debAsset && (
                  <div
                    onMouseMove={handleCardSpotlight}
                    className="algo-surface-elevated algo-interactive-card flex flex-col justify-between p-5"
                  >
                    <div className="relative z-10">
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.debTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.debDesc")}
                      </p>
                    </div>
                    <a
                      href={debAsset.url}
                      className="relative z-10 mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <IconDownload size={14} />
                      <span>{debAsset.name}</span>
                    </a>
                  </div>
                )}

                {rpmAsset && (
                  <div
                    onMouseMove={handleCardSpotlight}
                    className="algo-surface-elevated algo-interactive-card flex flex-col justify-between p-5"
                  >
                    <div className="relative z-10">
                      <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                        {t("home.quickDownload.rpmTitle")}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {t("home.quickDownload.rpmDesc")}
                      </p>
                    </div>
                    <a
                      href={rpmAsset.url}
                      className="relative z-10 mt-5 inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t("home.quickDownload.officialStoresLabel")}
              </span>
              <MicrosoftStoreBadge size="sm" />
              <SnapStoreBadge size="sm" />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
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
