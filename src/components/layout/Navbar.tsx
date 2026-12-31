// Scroll-aware liquid frosted glass floating navbar with cursor sheen, version badge, language dropdown, and Download CTA.
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import {
  IconCheck,
  IconChevronDown,
  IconMenu2,
  IconMoon,
  IconSun,
  IconWorld,
  IconX,
} from "@tabler/icons-react";
import { useTranslation } from "@/lib/i18n";
import { useLatestRelease } from "@/lib/releaseClient";
import { handleCardSpotlight } from "@/lib/spotlight";
import { useTheme } from "@/lib/theme";

const LANGUAGE_OPTIONS = [
  { code: "en" as const, short: "EN", label: "English" },
  { code: "uz" as const, short: "UZ", label: "O'zbekcha" },
];

export function Navbar() {
  const { language, setLanguage, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { release } = useLatestRelease();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        langMenuRef.current &&
        event.target instanceof Node &&
        !langMenuRef.current.contains(event.target)
      ) {
        setLangOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLangOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [langOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? "bg-[var(--accent-soft)] text-[var(--accent-light)] shadow-[inset_0_0_0_1px_var(--accent-border)]"
        : "text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
    }`;

  const anchorClass =
    "rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-all duration-200 hover:bg-white/[0.06] hover:text-[var(--text-primary)]";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-5">
      <div aria-hidden="true" className="algo-top-blur-veil" />

      <div
        onMouseMove={handleCardSpotlight}
        className={`algo-floating-nav pointer-events-auto relative mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:px-5 ${
          scrolled
            ? "algo-floating-nav--scrolled max-w-[960px]"
            : "max-w-[1040px]"
        }`}
      >
        {/* Clipped glass backdrop layer (keeps dropdown outside completely unclipped) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
        >
          <div className="algo-nav-sheen absolute inset-0" />
          <div
            className="absolute inset-x-8 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(251, 146, 60, 0.55) 48%, rgba(255, 255, 255, 0.4) 64%, transparent 100%)",
            }}
          />
        </div>

        {/* Left: Brand + compact version pill */}
        <Link
          to="/"
          className="group relative z-10 flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] transition-opacity hover:opacity-95"
        >
          <img
            src="/favicon.png"
            alt="AlgoJava logo"
            className="h-7 w-7 rounded-[7px] transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_0_16px_-2px_var(--accent-glow)]"
          />
          <span className="font-[family-name:var(--font-sans)] text-[15.5px] font-bold tracking-tight text-[var(--text-primary)]">
            AlgoJava
          </span>
          <span className="algo-tabular hidden rounded-full border border-[var(--accent-border)]/75 bg-[var(--accent-soft)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold leading-none text-[var(--accent-light)] sm:inline-flex">
            {release.tag}
          </span>
        </Link>

        {/* Center: Clean translucent pill links */}
        <nav
          className="relative z-10 hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          <a href="/#features" className={anchorClass}>
            {t("nav.features")}
          </a>
          <a href="/#curriculum" className={anchorClass}>
            {t("nav.curriculum")}
          </a>
          <NavLink to="/download" className={linkClass}>
            {t("nav.download")}
          </NavLink>
          <NavLink to="/docs/jdk" className={linkClass}>
            {t("nav.jdkGuide")}
          </NavLink>
          <NavLink to="/changelog" className={linkClass}>
            {t("nav.changelog")}
          </NavLink>
        </nav>

        {/* Right: Custom language dropdown + Theme icon + solid ember Download button */}
        <div className="relative z-10 flex shrink-0 items-center gap-2">
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label={t("nav.toggleLang")}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-secondary)]/70 px-2.5 text-[11.5px] font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]/80"
            >
              <IconWorld size={14} className="text-[var(--text-secondary)]" />
              <span>{language === "uz" ? "UZ" : "EN"}</span>
              <IconChevronDown
                size={13}
                className={`text-[var(--text-muted)] transition-transform duration-150 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                aria-label={t("nav.toggleLang")}
                className="algo-dropdown-pop absolute right-0 top-full mt-2.5 w-44 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface-elevated)]/90 p-1.5 shadow-[var(--shadow-lg)] backdrop-blur-2xl"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const selected = language === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        setLanguage(option.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                        selected
                          ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]/80 hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-75">
                          {option.short}
                        </span>
                        <span>{option.label}</span>
                      </span>
                      {selected && <IconCheck size={14} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("nav.toggleTheme")}
            title={t("nav.toggleTheme")}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-secondary)]/70 text-[var(--text-secondary)] backdrop-blur-md transition-all hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]/80 hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? <IconSun size={15} /> : <IconMoon size={15} />}
          </button>

          <Link
            to="/download"
            className="algo-cta-gradient hidden items-center rounded-lg px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_0_24px_-4px_var(--accent-glow)] sm:inline-flex"
          >
            {t("nav.download")}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-secondary)]/70 text-[var(--text-secondary)] backdrop-blur-md md:hidden"
          >
            {mobileOpen ? <IconX size={16} /> : <IconMenu2 size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-[1040px] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)]/85 p-4 shadow-[var(--shadow-lg)] backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            <a
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className={anchorClass}
            >
              {t("nav.features")}
            </a>
            <a
              href="/#curriculum"
              onClick={() => setMobileOpen(false)}
              className={anchorClass}
            >
              {t("nav.curriculum")}
            </a>
            <NavLink
              to="/download"
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {t("nav.download")}
            </NavLink>
            <NavLink
              to="/docs/jdk"
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {t("nav.jdkGuide")}
            </NavLink>
            <NavLink
              to="/changelog"
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {t("nav.changelog")}
            </NavLink>
            <NavLink
              to="/privacy"
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {t("nav.privacy")}
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
