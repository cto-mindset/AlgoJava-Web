// JDK installation guide with OS switcher tabs, numbered step badges, and colored spotlight cards.
import { useState } from "react";
import {
  IconBrandApple,
  IconBrandWindows,
  IconCheck,
  IconCoffee,
  IconExternalLink,
  IconSettings,
  IconTerminal2,
} from "@tabler/icons-react";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { useTranslation } from "@/lib/i18n";
import { buildCardGlowStyle, handleCardSpotlight } from "@/lib/spotlight";

function StepBadge({ num }: { num: string }) {
  return (
    <span className="algo-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[var(--accent-light)]">
      {num}
    </span>
  );
}

export function JdkDocsPage() {
  const { t } = useTranslation();
  const [osTab, setOsTab] = useState<"windows" | "linux" | "macos">("windows");

  return (
    <div className="algo-hero-backdrop relative overflow-hidden">
      <div className="mx-auto max-w-[920px] space-y-8 px-5 pb-14 pt-24">
        <div className="algo-fade-up">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-light)]">
            <IconCoffee size={14} />
            <span>{t("jdkDocs.badge")}</span>
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-sans)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t("jdkDocs.title")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t("jdkDocs.subtitle")}
          </p>
        </div>

        {/* Why Local JDK */}
        <section
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(249, 115, 22, 0.38)",
            "rgba(249, 115, 22, 0.15)",
            "rgba(249, 115, 22, 0.48)"
          )}
          className="algo-surface algo-interactive-card algo-fade-up group flex items-start gap-4 p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--accent-primary) 50%, transparent 100%)",
            }}
          />
          <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] transition-transform duration-300 group-hover:scale-105">
            <IconCoffee size={20} />
          </div>
          <div className="relative z-10">
            <h2 className="font-[family-name:var(--font-sans)] text-lg font-semibold text-[var(--text-primary)]">
              {t("jdkDocs.whyTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t("jdkDocs.whyBody")}
            </p>
            <a
              href="https://adoptium.net/temurin/releases/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-light)] hover:underline"
            >
              <span>{t("jdkDocs.openAdoptium")}</span>
              <IconExternalLink size={14} />
            </a>
          </div>
        </section>

        {/* OS Instructions */}
        <section
          className="algo-surface algo-fade-up space-y-6 p-6"
          style={{ animationDelay: "90ms" }}
        >
          <div
            role="tablist"
            aria-label="JDK installation OS"
            className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-input)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={osTab === "windows"}
              onClick={() => setOsTab("windows")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-xs font-semibold transition ${
                osTab === "windows"
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] shadow-[0_0_16px_-6px_var(--accent-glow)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <IconBrandWindows size={16} />
              <span>{t("jdkDocs.winTab")}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={osTab === "linux"}
              onClick={() => setOsTab("linux")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-xs font-semibold transition ${
                osTab === "linux"
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] shadow-[0_0_16px_-6px_var(--accent-glow)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <IconTerminal2 size={16} />
              <span>{t("jdkDocs.linuxTab")}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={osTab === "macos"}
              onClick={() => setOsTab("macos")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-xs font-semibold transition ${
                osTab === "macos"
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] shadow-[0_0_16px_-6px_var(--accent-glow)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <IconBrandApple size={16} />
              <span>{t("jdkDocs.macTab")}</span>
            </button>
          </div>

          {osTab === "windows" ? (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="01" />
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.winStep1Title")}
                  </h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  {t("jdkDocs.winStep1Desc")}
                </p>
                <CodeBlock
                  label="PowerShell"
                  code="winget install EclipseAdoptium.Temurin.21.JDK"
                />
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="02" />
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.winStep2Title")}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t("jdkDocs.winStep2Desc")}
                </p>
              </div>
            </div>
          ) : osTab === "linux" ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="01" />
                  <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.linuxStep1Title")}
                  </h3>
                </div>
                <CodeBlock
                  label="Ubuntu / Debian"
                  code="sudo apt update && sudo apt install -y openjdk-21-jdk"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="02" />
                  <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.linuxStep2Title")}
                  </h3>
                </div>
                <CodeBlock
                  label="Fedora / RHEL"
                  code="sudo dnf install -y java-21-openjdk-devel"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="03" />
                  <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.linuxStep3Title")}
                  </h3>
                </div>
                <CodeBlock label="Arch Linux" code="sudo pacman -S jdk21-openjdk" />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="01" />
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.macStep1Title")}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t("jdkDocs.macStep1Desc")}
                </p>
              </div>
              <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="02" />
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.macStep2Title")}
                  </h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  {t("jdkDocs.macStep2Desc")}
                </p>
                <CodeBlock
                  label="macOS Terminal (Homebrew)"
                  code="brew install --cask temurin@21"
                />
              </div>
              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center gap-2.5">
                  <StepBadge num="03" />
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                    {t("jdkDocs.macStep3Title")}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t("jdkDocs.macStep3Desc")}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Verify Installation */}
        <section
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(34, 197, 94, 0.36)",
            "rgba(34, 197, 94, 0.14)",
            "rgba(34, 197, 94, 0.46)"
          )}
          className="algo-surface algo-interactive-card algo-fade-up space-y-3 p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--status-success) 50%, transparent 100%)",
            }}
          />
          <div className="relative z-10 flex items-center gap-2 text-[var(--status-success)]">
            <IconCheck size={18} />
            <h2 className="font-[family-name:var(--font-sans)] text-lg font-semibold text-[var(--text-primary)]">
              {t("jdkDocs.verifyStepTitle")}
            </h2>
          </div>
          <p className="relative z-10 text-sm text-[var(--text-secondary)]">
            {t("jdkDocs.verifyStepDesc")}
          </p>
          <div className="relative z-10">
            <CodeBlock label="Verify JDK" code={"java -version\njavac -version"} />
          </div>
        </section>

        {/* Custom JDK Tip */}
        <section
          onMouseMove={handleCardSpotlight}
          style={buildCardGlowStyle(
            "rgba(249, 115, 22, 0.34)",
            "rgba(249, 115, 22, 0.13)",
            "rgba(249, 115, 22, 0.44)"
          )}
          className="algo-surface algo-interactive-card algo-fade-up group flex items-start gap-4 p-6"
        >
          <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12">
            <IconSettings size={20} />
          </div>
          <div className="relative z-10">
            <h2 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
              {t("jdkDocs.settingsTipTitle")}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t("jdkDocs.settingsTipBody")}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
