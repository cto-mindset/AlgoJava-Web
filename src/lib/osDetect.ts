import type { ClientOs } from "@/types/release";

/**
 * Detects desktop OS client-side for highlighting the primary download CTA.
 */
export function detectClientOs(): ClientOs {
  if (typeof navigator === "undefined") {
    return "windows";
  }

  const ua = `${navigator.userAgent} ${navigator.platform ?? ""}`.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  if (ua.includes("mac")) return "macos";
  return "unknown";
}
