import { useTheme } from "@/lib/theme";

export const SNAP_STORE_URL = "https://snapcraft.io/algojava";
export const SNAP_INSTALL_CMD = "sudo snap install algojava";

interface SnapStoreBadgeProps {
  className?: string;
  size?: "sm" | "md";
}

export function SnapStoreBadge({
  className = "",
  size = "md",
}: SnapStoreBadgeProps) {
  const { theme } = useTheme();
  const badgeSrc =
    theme === "light"
      ? "https://snapcraft.io/en/light/install.svg"
      : "https://snapcraft.io/en/dark/install.svg";

  return (
    <a
      href={SNAP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center transition hover:-translate-y-0.5 hover:opacity-95 ${className}`}
    >
      <img
        src={badgeSrc}
        alt="Get it from the Snap Store"
        width={182}
        height={56}
        decoding="async"
        className={size === "sm" ? "h-11 w-auto" : "h-12 w-auto"}
      />
    </a>
  );
}
