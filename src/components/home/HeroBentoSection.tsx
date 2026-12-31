// Exact 5-card asymmetric bento grid with pointer-tracking colored spotlights and ambient hover shadows.
import { useId } from "react";
import { Link } from "react-router";
import {
  IconArrowRight,
  IconCoffee,
  IconGitCompare,
  IconShieldCheck,
  IconTerminal2,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";

const VERTICAL_GRID_XS = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480];
const HORIZONTAL_GRID_YS = [12, 52, 92, 132, 172];

export function HeroBentoSection() {
  const { t } = useTranslation();
  const rawId = useId();
  const gradId = `bento-telemetry-grad-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <section
      id="features"
      className="mx-auto max-w-[1040px] scroll-mt-24 px-5 py-16"
    >
      <h2 className="algo-fade-up font-[family-name:var(--font-sans)] text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[28px]">
        {t("home.features.title")}
      </h2>

      {/* Exact 5-Card Asymmetric Bento Grid */}
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        {/* Left Hero Card: Native Rust Core + Full-Bleed Orthogonal Telemetry Chart */}
        <div
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(249, 115, 22, 0.42)",
            "rgba(249, 115, 22, 0.16)",
            "rgba(249, 115, 22, 0.5)"
          )}
          className="algo-surface algo-interactive-card algo-fade-up group flex flex-col justify-between p-6 lg:col-span-6 lg:row-span-2"
        >
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="max-w-sm">
              <h3 className="font-[family-name:var(--font-sans)] text-[18px] font-semibold tracking-tight text-[var(--text-primary)]">
                {t("home.features.localJdkTitle")}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {t("home.features.localJdkBody")}
              </p>
            </div>
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_-4px_var(--accent-glow)]">
              <IconShieldCheck size={20} />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative z-10 mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] transition-colors duration-300 group-hover:border-[var(--accent-border)]/45"
          >
            <svg
              viewBox="0 0 480 176"
              preserveAspectRatio="none"
              className="block h-44 w-full sm:h-48"
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--accent-primary)"
                    stopOpacity="0.44"
                  />
                  <stop
                    offset="58%"
                    stopColor="var(--accent-primary)"
                    stopOpacity="0.16"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent-primary)"
                    stopOpacity="0.02"
                  />
                </linearGradient>
              </defs>

              {VERTICAL_GRID_XS.map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={176}
                  stroke="var(--border-subtle)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {HORIZONTAL_GRID_YS.map((y, idx) => (
                <line
                  key={`hy-${y}`}
                  x1={0}
                  y1={y}
                  x2={480}
                  y2={y}
                  stroke={
                    idx === HORIZONTAL_GRID_YS.length - 1
                      ? "var(--border-default)"
                      : "var(--border-subtle)"
                  }
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              <path
                d="M 0 172 L 0 170 L 82 114 L 160 132 L 240 68 L 320 84 L 402 30 L 480 18 L 480 172 Z"
                fill={`url(#${gradId})`}
              />
              <path
                d="M 0 170 L 82 114 L 160 132 L 240 68 L 320 84 L 402 30 L 480 18"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth={6}
                strokeOpacity={0.22}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className="transition-opacity duration-300 group-hover:opacity-100"
              />
              <path
                d="M 0 170 L 82 114 L 160 132 L 240 68 L 320 84 L 402 30 L 480 18"
                fill="none"
                stroke="var(--accent-light)"
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        {/* Right Top-Middle: Smart IDE & Postfix */}
        <div
          onMouseMove={handleCardSpotlight}
          style={{
            ...buildCardGlowStyle(
              "rgba(249, 115, 22, 0.36)",
              "rgba(249, 115, 22, 0.14)",
              "rgba(249, 115, 22, 0.45)"
            ),
            animationDelay: "60ms",
          }}
          className="algo-surface algo-interactive-card algo-fade-up group flex flex-col justify-between gap-4 p-5 lg:col-span-3"
        >
          <h3 className="relative z-10 font-[family-name:var(--font-sans)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)]">
            {t("home.features.editorTitle")}
          </h3>

          <div className="relative z-10 grid grid-cols-12 items-end gap-2.5">
            <p className="col-span-6 text-[12px] leading-relaxed text-[var(--text-secondary)]">
              {t("home.features.editorBody")}
            </p>
            <div
              aria-hidden="true"
              className="col-span-6 space-y-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-input)] p-1.5 font-[family-name:var(--font-mono)] text-[9.5px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[var(--accent-border)]/55"
            >
              <div className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-medium text-[var(--accent-light)]">
                nums.fori
              </div>
              <div className="px-1.5 py-0.5 text-[var(--text-secondary)]">
                toArray()
              </div>
              <div className="px-1.5 py-0.5 text-[var(--text-muted)]">
                length
              </div>
            </div>
          </div>
        </div>

        {/* Right Top-Right: Code Compare */}
        <div
          onMouseMove={handleCardSpotlight}
          style={{
            ...buildCardGlowStyle(
              "rgba(34, 197, 94, 0.34)",
              "rgba(34, 197, 94, 0.14)",
              "rgba(34, 197, 94, 0.44)"
            ),
            animationDelay: "120ms",
          }}
          className="algo-surface algo-interactive-card algo-fade-up group flex flex-col justify-between gap-4 p-5 lg:col-span-3"
        >
          <div className="relative z-10 flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-sans)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)]">
              {t("home.features.compareTitle")}
            </h3>
            <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] text-[var(--status-success)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[var(--status-success-border)]">
              <IconGitCompare size={16} />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-12 items-end gap-2.5">
            <p className="col-span-6 text-[12px] leading-relaxed text-[var(--text-secondary)]">
              {t("home.features.compareBody")}
            </p>
            <div
              aria-hidden="true"
              className="col-span-6 space-y-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-input)] p-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[var(--status-success-border)]"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-3/5 rounded-full bg-rose-500/75" />
                <span className="h-1.5 w-1/5 rounded-full bg-[var(--border-default)]" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-4/5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1/2 rounded-full bg-emerald-500/50" />
                <span className="h-1.5 w-1/4 rounded-full bg-[var(--border-subtle)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Bottom-Middle: Offline Scratchpad */}
        <div
          onMouseMove={handleCardSpotlight}
          style={{
            ...buildCardGlowStyle(
              "rgba(56, 189, 248, 0.34)",
              "rgba(56, 189, 248, 0.14)",
              "rgba(56, 189, 248, 0.44)"
            ),
            animationDelay: "180ms",
          }}
          className="algo-surface algo-interactive-card algo-fade-up group flex flex-col justify-between gap-3 p-5 lg:col-span-3"
        >
          <div className="relative z-10 flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-sans)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)]">
              {t("home.features.scratchpadTitle")}
            </h3>
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] text-[var(--status-info)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[var(--status-info-border)]">
              <IconTerminal2 size={17} />
            </div>
          </div>
          <p className="relative z-10 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {t("home.features.scratchpadBody")}
          </p>
        </div>

        {/* Right Bottom-Right: 1-Click JDK 21 */}
        <div
          onMouseMove={handleCardSpotlight}
          style={{
            ...buildCardGlowStyle(
              "rgba(245, 158, 11, 0.38)",
              "rgba(245, 158, 11, 0.15)",
              "rgba(245, 158, 11, 0.46)"
            ),
            animationDelay: "240ms",
          }}
          className="algo-surface algo-interactive-card algo-fade-up group flex flex-col justify-between gap-3 p-5 lg:col-span-3"
        >
          <div className="relative z-10 flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-sans)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)]">
              {t("home.features.autoImportsTitle")}
            </h3>
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)]/70 bg-[var(--accent-soft)] text-[var(--accent-light)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              <IconCoffee size={17} />
            </div>
          </div>
          <p className="relative z-10 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {t("home.features.autoImportsBody")}
          </p>
        </div>
      </div>

      {/* Compact single capability micro-bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-3 text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          {[
            t("home.features.spotlightTag1"),
            t("home.features.spotlightTag2"),
            t("home.features.spotlightTag3"),
            t("home.features.spotlightTag4"),
          ].map((tagLabel) => (
            <span
              key={tagLabel}
              className="rounded-full border border-[var(--border-default)] bg-[var(--bg-surface-elevated)]/75 px-2.5 py-0.5 font-medium text-[var(--text-secondary)]"
            >
              {tagLabel}
            </span>
          ))}
        </div>

        <Link
          to="/changelog"
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[var(--accent-light)] hover:underline"
        >
          <span>{t("home.features.spotlightLink")}</span>
          <IconArrowRight size={13} />
        </Link>
      </div>
    </section>
  );
}
