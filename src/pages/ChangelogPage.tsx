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

export function ChangelogPage() {
  const { language, t } = useTranslation();
  const { entries, syncedLive } = useChangelogReleases(
    t("changelog.fallbackSummary"),
    t("changelog.fallbackSummary")
  );
  const latestStableVersion = entries.find((e) => e.channel === "stable")?.version;

  return (
    <div className="mx-auto max-w-[920px] space-y-8 px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {t("changelog.title")}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
            {t("changelog.subtitle")}
          </p>
        </div>

        {syncedLive && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-success)]">
            <IconRefresh size={13} />
            <span>{t("changelog.liveSynced")}</span>
          </span>
        )}
      </div>

      <div className="space-y-6">
        {entries.map((entry) => {
          const copy = language === "uz" ? entry.uz : entry.en;
          const isRc = entry.channel === "rc";
          const isBeta = entry.channel === "beta";
          const isPreview = isRc || isBeta;
          const isLatestStable = !isPreview && entry.version === latestStableVersion;

          return (
            <article
              key={entry.version}
              className={`algo-surface p-6 sm:p-8 ${
                isRc
                  ? "border-[var(--status-info-border)]"
                  : isBeta
                    ? "border-[var(--status-warning-border)]"
                    : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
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
                  <span className="text-xs text-[var(--text-muted)]">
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
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--status-info-border)] bg-[var(--status-info-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <IconLock
                    size={15}
                    className="mt-0.5 shrink-0 text-[var(--status-info)]"
                  />
                  <span>{t("changelog.rcNotice")}</span>
                </div>
              ) : (
                isBeta && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--status-warning-border)] bg-[var(--status-warning-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <IconLock
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--status-warning)]"
                    />
                    <span>{t("changelog.betaNotice")}</span>
                  </div>
                )
              )}

              <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--text-primary)] sm:text-base">
                {copy.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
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
          );
        })}
      </div>
    </div>
  );
}
