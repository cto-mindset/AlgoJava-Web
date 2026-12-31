// Privacy policy page presenting AlgoJava's offline guarantees in a 2-column colored spotlight card grid.
import {
  IconCloudDownload,
  IconDatabase,
  IconLock,
  IconMail,
  IconShieldCheck,
  IconWifiOff,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";

export function PrivacyPage() {
  const { t } = useTranslation();

  const sections = [
    {
      title: t("privacy.s1Title"),
      body: t("privacy.s1Body"),
      icon: IconWifiOff,
      color: "#22c55e",
    },
    {
      title: t("privacy.s2Title"),
      body: t("privacy.s2Body"),
      icon: IconDatabase,
      color: "#38bdf8",
    },
    {
      title: t("privacy.s3Title"),
      body: t("privacy.s3Body"),
      icon: IconShieldCheck,
      color: "#10b981",
    },
    {
      title: t("privacy.s4Title"),
      body: t("privacy.s4Body"),
      icon: IconCloudDownload,
      color: "#f59e0b",
    },
    {
      title: t("privacy.s5Title"),
      body: t("privacy.s5Body"),
      icon: IconLock,
      color: "#f97316",
    },
    {
      title: t("privacy.s6Title"),
      body: t("privacy.s6Body"),
      icon: IconMail,
      color: "#818cf8",
    },
  ];

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      <div className="mx-auto max-w-[960px] space-y-8 px-5 pb-14 pt-24">
        <div className="algo-fade-up border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-success)]">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-success)] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--status-success)]" />
              </span>
              <IconShieldCheck size={14} />
              <span>{t("privacy.badge")}</span>
            </span>
            <span className="rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]">
              {t("privacy.updated")}
            </span>
          </div>
          <h1 className="mt-3 font-[family-name:var(--font-sans)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t("privacy.title")}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t("privacy.intro")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <section
                key={section.title}
                onMouseMove={handleCardSpotlight}
                style={{
                  ...buildCardGlowStyle(
                    `${section.color}42`,
                    `${section.color}1e`,
                    `${section.color}6c`
                  ),
                  animationDelay: `${idx * 55}ms`,
                }}
                className="algo-surface algo-interactive-card algo-fade-up group flex flex-col gap-3 p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${section.color} 50%, transparent 100%)`,
                  }}
                />
                <div className="relative z-10 flex items-center gap-3">
                  <div
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      color: section.color,
                      backgroundColor: `${section.color}16`,
                      borderColor: `${section.color}3c`,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h2 className="font-[family-name:var(--font-sans)] text-[16px] font-semibold leading-snug text-[var(--text-primary)]">
                    {section.title}
                  </h2>
                </div>
                <p className="relative z-10 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {section.body}
                </p>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
