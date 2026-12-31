/**
 * Token definitions.
 *
 * These are the canonical defaults. The same values live in
 * `src/core/styles/tokens.css` as CSS custom properties — this
 * module is the TypeScript mirror, used when a component needs
 * to compute values (e.g. building an inline style from a
 * `theme` prop override).
 *
 * Any change here MUST be mirrored in tokens.css, and vice versa.
 * The two files are a manual contract.
 */

import type { ThemeTokens } from "../utils/types";

/** Default light theme — matches tokens.css `:root` values. */
export const lightTokens: ThemeTokens = {
  // ── Brand ──────────────────────────────────────────────────
  primary: "99 102 241",
  primaryHover: "79 70 229",
  primarySoft: "238 242 255",
  primaryFg: "255 255 255",

  // ── Neutrals ───────────────────────────────────────────────
  bg: "255 255 255",
  surface: "248 250 252",
  surfaceMuted: "241 245 249",
  border: "226 232 240",
  borderStrong: "203 213 225",
  fg: "15 23 42",
  muted: "100 116 139",
  subtle: "148 163 184",

  // ── Semantic ───────────────────────────────────────────────
  success: "16 185 129",
  successSoft: "236 253 245",
  warning: "245 158 11",
  warningSoft: "255 251 235",
  danger: "239 68 68",
  dangerSoft: "254 242 242",
  dangerFg: "255 255 255",
  info: "59 130 246",

  // ── Shape ──────────────────────────────────────────────────
  radiusSm: "0.25rem",
  radius: "0.5rem",
  radiusLg: "0.75rem",
  radiusFull: "9999px",

  // ── Typography ─────────────────────────────────────────────
  font: '"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontMono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',

  // ── Shadows ────────────────────────────────────────────────
  shadowSm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  shadowMd:
    "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  shadowLg:
    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  shadowXl:
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",

  // ── Motion ─────────────────────────────────────────────────
  durationFast: "150ms",
  durationBase: "200ms",
  durationSlow: "300ms",
  durationSlower: "500ms",
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeIn: "cubic-bezier(0.7, 0, 0.84, 0)",
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  easeSpring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
};

/** Dark theme — matches tokens.css `.speedui-theme-dark`. */
export const darkTokens: ThemeTokens = {
  ...lightTokens,

  // ── Neutrals ───────────────────────────────────────────────
  bg: "15 23 42",
  surface: "30 41 59",
  surfaceMuted: "51 65 85",
  border: "51 65 85",
  borderStrong: "71 85 105",
  fg: "248 250 252",
  muted: "148 163 184",
  subtle: "100 116 139",

  // ── Brand (lighter for contrast on dark) ───────────────────
  primary: "129 140 248",
  primaryHover: "99 102 241",
  primarySoft: "30 27 75",

  // ── Semantic (lighter for contrast on dark) ────────────────
  success: "52 211 153",
  successSoft: "6 78 59",
  warning: "251 191 36",
  warningSoft: "69 26 3",
  danger: "248 113 113",
  dangerSoft: "60 10 10",
  dangerFg: "15 23 42",
  info: "96 165 250",

  // ── Shadows (deeper on dark) ───────────────────────────────
  shadowSm: "0 1px 2px 0 rgb(0 0 0 / 0.3)",
  shadowMd:
    "0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3)",
  shadowLg:
    "0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.3)",
  shadowXl:
    "0 20px 25px -5px rgb(0 0 0 / 0.4), 0 8px 10px -6px rgb(0 0 0 / 0.3)",
};

/**
 * Map a ThemeTokens key to its CSS custom property name.
 * Used by ThemeProvider and component theme-prop handling.
 */
export const tokenToCssVar: Record<keyof ThemeTokens, string> = {
  // Brand
  primary: "--speedui-primary",
  primaryHover: "--speedui-primary-hover",
  primarySoft: "--speedui-primary-soft",
  primaryFg: "--speedui-primary-fg",

  // Neutrals
  bg: "--speedui-bg",
  surface: "--speedui-surface",
  surfaceMuted: "--speedui-surface-muted",
  border: "--speedui-border",
  borderStrong: "--speedui-border-strong",
  fg: "--speedui-fg",
  muted: "--speedui-muted",
  subtle: "--speedui-subtle",

  // Semantic
  success: "--speedui-success",
  successSoft: "--speedui-success-soft",
  warning: "--speedui-warning",
  warningSoft: "--speedui-warning-soft",
  danger: "--speedui-danger",
  dangerSoft: "--speedui-danger-soft",
  dangerFg: "--speedui-danger-fg",
  info: "--speedui-info",

  // Shape
  radiusSm: "--speedui-radius-sm",
  radius: "--speedui-radius",
  radiusLg: "--speedui-radius-lg",
  radiusFull: "--speedui-radius-full",

  // Typography
  font: "--speedui-font",
  fontMono: "--speedui-font-mono",

  // Shadows
  shadowSm: "--speedui-shadow-sm",
  shadowMd: "--speedui-shadow-md",
  shadowLg: "--speedui-shadow-lg",
  shadowXl: "--speedui-shadow-xl",

  // Motion
  durationFast: "--speedui-duration-fast",
  durationBase: "--speedui-duration-base",
  durationSlow: "--speedui-duration-slow",
  durationSlower: "--speedui-duration-slower",
  easeOut: "--speedui-ease-out",
  easeIn: "--speedui-ease-in",
  easeInOut: "--speedui-ease-in-out",
  easeSpring: "--speedui-ease-spring",
};

/**
 * Convert a ThemeTokens override into an inline CSS custom-property
 * style object. Used when a component receives `theme={{ primary: ... }}`.
 */
export function tokensToStyle(
  overrides: Partial<ThemeTokens>,
): Record<string, string> {
  const style: Record<string, string> = {};
  for (const [key, value] of Object.entries(overrides)) {
    const cssVar = tokenToCssVar[key as keyof ThemeTokens];
    if (cssVar && value !== undefined) {
      style[cssVar] = value;
    }
  }
  return style;
}