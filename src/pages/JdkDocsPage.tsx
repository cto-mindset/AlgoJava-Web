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

export function JdkDocsPage() {
  const { t } = useTranslation();
  const [osTab, setOsTab] = useState<"windows" | "linux" | "macos">("windows");

  return (
    <div className="mx-auto max-w-[920px] space-y-8 px-5 py-12">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-light)]">
          <IconCoffee size={14} />
          <span>{t("jdkDocs.badge")}</span>
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-sans)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t("jdkDocs.title")}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {t("jdkDocs.subtitle")}
        </p>
      </div>

      {/* Why Local JDK */}
      <section className="algo-surface p-6">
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
      </section>

      {/* OS Instructions */}
      <section className="algo-surface space-y-6 p-6">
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
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
              osTab === "windows"
                ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
              osTab === "linux"
                ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition ${
              osTab === "macos"
                ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <IconBrandApple size={16} />
            <span>{t("jdkDocs.macTab")}</span>
          </button>
        </div>

        {osTab === "windows" ? (
          <div className="space-y-6">
            <div className="space-y-2.5">
              <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.winStep1Title")}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {t("jdkDocs.winStep1Desc")}
              </p>
              <CodeBlock
                label="PowerShell"
                code="winget install EclipseAdoptium.Temurin.21.JDK"
              />
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.winStep2Title")}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {t("jdkDocs.winStep2Desc")}
              </p>
            </div>
          </div>
        ) : osTab === "linux" ? (
          <div className="space-y-5">
            <div className="space-y-2">
              <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.linuxStep1Title")}
              </h3>
              <CodeBlock
                label="Ubuntu / Debian"
                code="sudo apt update && sudo apt install -y openjdk-21-jdk"
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.linuxStep2Title")}
              </h3>
              <CodeBlock
                label="Fedora / RHEL"
                code="sudo dnf install -y java-21-openjdk-devel"
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.linuxStep3Title")}
              </h3>
              <CodeBlock label="Arch Linux" code="sudo pacman -S jdk21-openjdk" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.macStep1Title")}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {t("jdkDocs.macStep1Desc")}
              </p>
            </div>
            <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.macStep2Title")}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {t("jdkDocs.macStep2Desc")}
              </p>
              <CodeBlock
                label="macOS Terminal (Homebrew)"
                code="brew install --cask temurin@21"
              />
            </div>
            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
                {t("jdkDocs.macStep3Title")}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {t("jdkDocs.macStep3Desc")}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Verify Installation */}
      <section className="algo-surface space-y-3 p-6">
        <div className="flex items-center gap-2 text-[var(--status-success)]">
          <IconCheck size={18} />
          <h2 className="font-[family-name:var(--font-sans)] text-lg font-semibold text-[var(--text-primary)]">
            {t("jdkDocs.verifyStepTitle")}
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          {t("jdkDocs.verifyStepDesc")}
        </p>
        <CodeBlock label="Verify JDK" code={"java -version\njavac -version"} />
      </section>

      {/* Custom JDK Tip */}
      <section className="algo-surface flex items-start gap-4 p-6">
        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]">
          <IconSettings size={20} />
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-sans)] text-base font-semibold text-[var(--text-primary)]">
            {t("jdkDocs.settingsTipTitle")}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t("jdkDocs.settingsTipBody")}
          </p>
        </div>
      </section>
    </div>
  );
}
