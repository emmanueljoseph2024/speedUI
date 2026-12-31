/**
 * Shared types for SpeedUI's customization system.
 *
 * These are the public contract that every component inherits:
 *   - RenderLink: plug in any router
 *   - Theme: light | dark | token overrides
 *   - ThemeTokens: the named token set
 */

import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Props the library passes to whatever element represents a link.
 * Consumers can replace the default `<a>` with a router's `<Link>`
 * by supplying a `renderLink` function that spreads these.
 */
export type LinkProps = ComponentPropsWithoutRef<"a">;

/**
 * A function that renders a link element. The component supplies
 * `href` + `children` + rest; the consumer decides the element.
 *
 * Default (used when no renderLink is passed): plain `<a>`.
 */
export type RenderLink = (props: LinkProps) => ReactNode;

/**
 * The complete design token set. Keys mirror the `--speedui-*`
 * CSS custom properties without the prefix.
 *
 * Color values are RGB channel triplets as strings (e.g. "99 102 241"),
 * not hex — this is required for Tailwind opacity modifiers to work
 * (`bg-primary/50` compiles to `rgb(var(--speedui-primary) / 0.5)`).
 */
export interface ThemeTokens {
  // ── Brand ──────────────────────────────────────────────────
  primary: string;
  primaryHover: string;
  primarySoft: string;
  primaryFg: string;

  // ── Neutrals ───────────────────────────────────────────────
  bg: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;
  fg: string;
  muted: string;
  subtle: string;

  // ── Semantic ───────────────────────────────────────────────
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  dangerFg: string;
  info: string;

  // ── Shape ──────────────────────────────────────────────────
  radiusSm: string;
  radius: string;
  radiusLg: string;
  radiusFull: string;

  // ── Typography ─────────────────────────────────────────────
  font: string;
  fontMono: string;

  // ── Shadows ────────────────────────────────────────────────
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
  shadowXl: string;

  // ── Motion ─────────────────────────────────────────────────
  durationFast: string;
  durationBase: string;
  durationSlow: string;
  durationSlower: string;
  easeOut: string;
  easeIn: string;
  easeInOut: string;
  easeSpring: string;
}

/**
 * The `theme` prop value on any component.
 *   "light" | "dark"  — preset
 *   Partial<ThemeTokens> — per-instance overrides
 */
export type Theme = "light" | "dark" | Partial<ThemeTokens>;