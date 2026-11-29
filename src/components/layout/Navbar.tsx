import { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  IconDownload,
  IconMenu2,
  IconMoon,
  IconSun,
  IconX,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { useLatestRelease } from "@/lib/releaseClient";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { language, setLanguage, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { release } = useLatestRelease();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: "/", label: t("nav.home"), end: true },
    { to: "/download", label: t("nav.download"), end: false },
    { to: "/docs/jdk", label: t("nav.jdkGuide"), end: false },
    { to: "/changelog", label: t("nav.changelog"), end: false },
    { to: "/privacy", label: t("nav.privacy"), end: false },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-[var(--radius-sm)] px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[var(--text-primary)] transition hover:opacity-90"
        >
          <img
            src="/favicon.png"
            alt="AlgoJava logo"
            className="h-8 w-8 rounded-[var(--radius-sm)] shadow-sm"
          />
          <span className="font-[family-name:var(--font-sans)] text-lg font-bold tracking-tight">
            Algo<span className="algo-accent-text">Java</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t("nav.toggleLang")}
            className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`rounded-[6px] px-2 py-1 transition ${
                language === "en"
                  ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("uz")}
              aria-pressed={language === "uz"}
              className={`rounded-[6px] px-2 py-1 transition ${
                language === "uz"
                  ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              UZ
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("nav.toggleTheme")}
            title={t("nav.toggleTheme")}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>

          {/* Desktop Primary CTA */}
          <Link
            to="/download"
            className="algo-cta-gradient hidden items-center gap-1.5 rounded-[var(--radius-sm)] px-3.5 py-1.5 text-xs font-semibold transition sm:inline-flex"
          >
            <IconDownload size={15} />
            <span>{t("nav.downloadCta", { version: release.tag })}</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden"
          >
            {mobileOpen ? <IconX size={17} /> : <IconMenu2 size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
