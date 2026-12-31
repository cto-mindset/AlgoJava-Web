// Release timeline page with channel-colored spotlight cards, glowing nodes, and live GitHub sync status.
import {
  IconExternalLink,
  IconFlask,
  IconLock,
  IconRefresh,
  IconShieldCheck,
  IconSparkles,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { useChangelogReleases } from "@/lib/releaseClient";
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";

export function ChangelogPage() {
  const { language, t } = useTranslation();
  const { entries, syncedLive } = useChangelogReleases(
    t("changelog.fallbackSummary"),
    t("changelog.fallbackSummary")
  );
  const latestStableVersion = entries.find((e) => e.channel === "stable")?.version;

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      <div className="mx-auto max-w-[920px] space-y-8 px-5 pb-14 pt-24">
        <div className="algo-fade-up flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div>
            <h1 className="font-[family-name:var(--font-sans)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {t("changelog.title")}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {t("changelog.subtitle")}
            </p>
          </div>

          {syncedLive && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-success)]">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-success)] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--status-success)]" />
              </span>
              <IconRefresh size={13} />
              <span>{t("changelog.liveSynced")}</span>
            </span>
          )}
        </div>

        {/* Vertical Timeline Spine */}
        <div className="relative space-y-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-[11px] top-4 hidden w-px bg-gradient-to-b from-[var(--accent-border)] via-[var(--border-default)] to-transparent sm:block"
          />

          {entries.map((entry, idx) => {
            const copy = language === "uz" ? entry.uz : entry.en;
            const isRc = entry.channel === "rc";
            const isBeta = entry.channel === "beta";
            const isPreview = isRc || isBeta;
            const isLatestStable = !isPreview && entry.version === latestStableVersion;

            const glowStyle = isRc
              ? buildCardGlowStyle(
                  "rgba(56, 189, 248, 0.34)",
                  "rgba(56, 189, 248, 0.13)",
                  "rgba(56, 189, 248, 0.46)"
                )
              : isBeta
                ? buildCardGlowStyle(
                    "rgba(245, 158, 11, 0.34)",
                    "rgba(245, 158, 11, 0.13)",
                    "rgba(245, 158, 11, 0.46)"
                  )
                : isLatestStable
                  ? buildCardGlowStyle(
                      "rgba(249, 115, 22, 0.42)",
                      "rgba(249, 115, 22, 0.16)",
                      "rgba(249, 115, 22, 0.52)"
                    )
                  : buildCardGlowStyle(
                      "rgba(34, 197, 94, 0.3)",
                      "rgba(34, 197, 94, 0.12)",
                      "rgba(34, 197, 94, 0.42)"
                    );

            const nodeColor = isRc
              ? "var(--status-info)"
              : isBeta
                ? "var(--status-warning)"
                : isLatestStable
                  ? "var(--accent-primary)"
                  : "var(--status-success)";

            return (
              <div
                key={entry.version}
                style={{ animationDelay: `${Math.min(idx, 5) * 55}ms` }}
                className="algo-fade-up relative"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-8 hidden h-3 w-3 items-center justify-center rounded-full border-2 border-[var(--bg-canvas)] sm:flex"
                  style={{ backgroundColor: nodeColor }}
                >
                  {isLatestStable && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                      style={{ backgroundColor: nodeColor }}
                    />
                  )}
                </span>

                <article
                  onMouseMove={handleCardSpotlight}
                  style={glowStyle}
                  className={`algo-surface algo-interactive-card p-6 sm:p-8 ${
                    isRc
                      ? "border-[var(--status-info-border)]"
                      : isBeta
                        ? "border-[var(--status-warning-border)]"
                        : ""
                  }`}
                >
                  {isLatestStable && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, var(--accent-primary) 50%, transparent 100%)",
                      }}
                    />
                  )}

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-[family-name:var(--font-sans)] text-2xl font-bold text-[var(--text-primary)]">
                        {entry.tag}
                      </span>
                      {isRc ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-info)]">
                          <IconShieldCheck size={12} />
                          <span>{t("changelog.rcBadge")}</span>
                        </span>
                      ) : isBeta ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--status-warning-border)] bg-[var(--status-warning-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-warning)]">
                          <IconFlask size={12} />
                          <span>{t("changelog.betaBadge")}</span>
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            isLatestStable
                              ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]"
                              : "border-[var(--status-success-border)] bg-[var(--status-success-soft)] text-[var(--status-success)]"
                          }`}
                        >
                          {isLatestStable && <IconSparkles size={12} />}
                          <span>{t("changelog.stableBadge")}</span>
                        </span>
                      )}
                      {entry.source === "live" && (
                        <span className="inline-flex items-center rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-info)]">
                          {t("changelog.liveBadge")}
                        </span>
                      )}
                      <span className="algo-tabular text-xs text-[var(--text-muted)]">
                        {entry.date}
                      </span>
                    </div>

                    {isPreview ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                        <IconLock size={13} />
                        <span>{t("changelog.betaNoDownloadBadge")}</span>
                      </span>
                    ) : (
                      <a
                        href={entry.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-light)] hover:underline"
                      >
                        <span>{t("changelog.githubTag")}</span>
                        <IconExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  {isRc ? (
                    <div className="relative z-10 mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--status-info-border)] bg-[var(--status-info-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                      <IconLock
                        size={15}
                        className="mt-0.5 shrink-0 text-[var(--status-info)]"
                      />
                      <span>{t("changelog.rcNotice")}</span>
                    </div>
                  ) : (
                    isBeta && (
                      <div className="relative z-10 mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--status-warning-border)] bg-[var(--status-warning-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                        <IconLock
                          size={15}
                          className="mt-0.5 shrink-0 text-[var(--status-warning)]"
                        />
                        <span>{t("changelog.betaNotice")}</span>
                      </div>
                    )
                  )}

                  <p className="relative z-10 mt-4 text-sm font-medium leading-relaxed text-[var(--text-primary)] sm:text-base">
                    {copy.summary}
                  </p>

                  <ul className="relative z-10 mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {copy.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isRc
                              ? "bg-[var(--status-info)]"
                              : isBeta
                                ? "bg-[var(--status-warning)]"
                                : "bg-[var(--accent-light)]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
