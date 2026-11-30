import { Link } from "react-router";
import {
  IconBrandGithub,
  IconBrandTelegram,
  IconBug,
  IconShieldCheck,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto max-w-[1200px] px-5 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <img
                src="/favicon.png"
                alt="AlgoJava"
                className="h-7 w-7 rounded-[var(--radius-xs)]"
              />
              <span className="font-[family-name:var(--font-sans)] text-base font-bold text-[var(--text-primary)]">
                Algo<span className="algo-accent-text">Java</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t("footer.tagline")}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-soft)] px-2.5 py-1 text-xs font-medium text-[var(--status-success)]">
              <IconShieldCheck size={14} />
              <span>{t("common.freeOffline")}</span>
            </div>
          </div>

          {/* Product */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("footer.product")}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/download" className="transition hover:text-[var(--text-primary)]">
                  {t("nav.download")}
                </Link>
              </li>
              <li>
                <Link to="/changelog" className="transition hover:text-[var(--text-primary)]">
                  {t("nav.changelog")}
                </Link>
              </li>
              <li>
                <a
                  href="https://apps.microsoft.com/detail/9N59HT283LZH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[var(--text-primary)]"
                >
                  {t("footer.microsoftStore")}
                </a>
              </li>
              <li>
                <a
                  href="https://snapcraft.io/algojava"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[var(--text-primary)]"
                >
                  {t("footer.snapStore")}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/cto-mindset/algojava-releases/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[var(--text-primary)]"
                >
                  {t("common.viewAllReleases")}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("footer.resources")}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/docs/jdk" className="transition hover:text-[var(--text-primary)]">
                  {t("nav.jdkGuide")}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition hover:text-[var(--text-primary)]">
                  {t("nav.privacy")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dylan Labs Community */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("footer.community")}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href="https://t.me/dylanlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--text-primary)]"
                >
                  <IconBrandTelegram size={15} className="text-[var(--status-info)]" />
                  <span>@dylanlabs</span>
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/dylanlabs_community"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--text-primary)]"
                >
                  <IconBrandTelegram size={15} className="text-[var(--accent-light)]" />
                  <span>@dylanlabs_community</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/cto-mindset/algojava-releases/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--text-primary)]"
                >
                  <IconBug size={15} />
                  <span>GitHub Issues</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/cto-mindset"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--text-primary)]"
                >
                  <IconBrandGithub size={15} />
                  <span>cto-mindset</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>{t("footer.copyright", { year })}</p>
          <span>{t("common.byDylanLabs")}</span>
        </div>
      </div>
    </footer>
  );
}
