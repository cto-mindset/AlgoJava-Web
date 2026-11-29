import { IconShieldCheck } from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";

export function PrivacyPage() {
  const { t } = useTranslation();

  const sections = [
    { title: t("privacy.s1Title"), body: t("privacy.s1Body") },
    { title: t("privacy.s2Title"), body: t("privacy.s2Body") },
    { title: t("privacy.s3Title"), body: t("privacy.s3Body") },
    { title: t("privacy.s4Title"), body: t("privacy.s4Body") },
    { title: t("privacy.s5Title"), body: t("privacy.s5Body") },
    { title: t("privacy.s6Title"), body: t("privacy.s6Body") },
  ];

  return (
    <div className="mx-auto max-w-[860px] space-y-6 px-5 py-12">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-success)]">
          <IconShieldCheck size={14} />
          <span>{t("privacy.badge")}</span>
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t("privacy.title")}
        </h1>
        <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
          {t("privacy.updated")}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {t("privacy.intro")}
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <section key={section.title} className="algo-surface p-6">
            <h2 className="font-[family-name:var(--font-sans)] text-lg font-semibold text-[var(--text-primary)]">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
