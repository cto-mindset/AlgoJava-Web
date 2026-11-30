import { useTheme } from "@/lib/theme";

export const MICROSOFT_STORE_ID = "9N59HT283LZH";
export const MICROSOFT_STORE_URL =
  "https://apps.microsoft.com/detail/9N59HT283LZH";

interface MicrosoftStoreBadgeProps {
  className?: string;
  size?: "sm" | "md";
}

export function MicrosoftStoreBadge({
  className = "",
  size = "md",
}: MicrosoftStoreBadgeProps) {
  const { theme } = useTheme();
  const badgeSrc =
    theme === "light"
      ? "https://get.microsoft.com/images/en-us%20light.svg"
      : "https://get.microsoft.com/images/en-us%20dark.svg";

  return (
    <a
      href={MICROSOFT_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center transition hover:-translate-y-0.5 hover:opacity-95 ${className}`}
    >
      <img
        src={badgeSrc}
        alt="Download from Microsoft Store"
        width={161}
        height={44}
        decoding="async"
        className={`${
          size === "sm" ? "h-11" : "h-12"
        } w-auto rounded-[6px] border border-[var(--border-default)]`}
      />
    </a>
  );
}
