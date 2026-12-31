// Cursor-tracking radial spotlight and custom colored shadow helpers for interactive cards.
import type { CSSProperties, MouseEvent } from "react";

type SpotlightCssVars = CSSProperties & {
  "--card-glow"?: string;
  "--card-spot"?: string;
  "--card-border-hover"?: string;
};

/**
 * Updates CSS custom properties `--spot-x` and `--spot-y` on the hovered card
 * so its radial spotlight follows the pointer cleanly without React re-renders.
 */
export function handleCardSpotlight(event: MouseEvent<HTMLElement>): void {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty("--spot-x", `${x}px`);
  event.currentTarget.style.setProperty("--spot-y", `${y}px`);
}

/**
 * Builds typed inline CSS custom properties configuring a card's hover glow, spotlight tint, and border.
 */
export function buildCardGlowStyle(
  glow: string,
  spot: string,
  borderHover?: string
): SpotlightCssVars {
  return {
    "--card-glow": glow,
    "--card-spot": spot,
    ...(borderHover ? { "--card-border-hover": borderHover } : {}),
  };
}
