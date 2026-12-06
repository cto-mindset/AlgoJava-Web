import { IconExternalLink, IconRefresh, IconSparkles } from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { useChangelogReleases } from "@/lib/releaseClient";

export function ChangelogPage() {
  const { language, t } = useTranslation();
  const { entries, syncedLive } = useChangelogReleases(
    t("changelog.fallbackSummary"),
    t("changelog.fallbackSummary")
  );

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
        {entries.map((entry, idx) => {
          const copy = language === "uz" ? entry.uz : entry.en;
          return (
            <article key={entry.version} className="algo-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-[family-name:var(--font-sans)] text-2xl font-bold text-[var(--text-primary)]">
                    {entry.tag}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      idx === 0
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]"
                        : "border-[var(--status-success-border)] bg-[var(--status-success-soft)] text-[var(--status-success)]"
                    }`}
                  >
                    {idx === 0 && <IconSparkles size={12} />}
                    <span>{t("changelog.stableBadge")}</span>
                  </span>
                  {entry.source === "live" && (
                    <span className="inline-flex items-center rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-info)]">
                      {t("changelog.liveBadge")}
                    </span>
                  )}
                  <span className="text-xs text-[var(--text-muted)]">
                    {entry.date}
                  </span>
                </div>

                <a
                  href={entry.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-light)] hover:underline"
                >
                  <span>{t("changelog.githubTag")}</span>
                  <IconExternalLink size={14} />
                </a>
              </div>

              <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--text-primary)] sm:text-base">
                {copy.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {copy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-light)]" />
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
