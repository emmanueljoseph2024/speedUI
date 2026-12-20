/**
 * Token definitions.
 *
 * These are the canonical defaults. The same values live in
 * `src/core/styles/tokens.css` as CSS custom properties — this
 * module is the TypeScript mirror, used when a component needs
 * to compute values (e.g. building an inline style from a
 * `theme` prop override).
 */

import type { ThemeTokens } from "../utils/types";

/** Default light theme — matches tokens.css `:root` values. */
export const lightTokens: ThemeTokens = {
  primary: "99 102 241",
  primaryFg: "255 255 255",
  bg: "255 255 255",
  surface: "248 250 252",
  fg: "15 23 42",
  muted: "100 116 139",
  border: "226 232 240",
  danger: "220 38 38",
  dangerFg: "255 255 255",
  radius: "0.5rem",
  font: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

/** Dark theme — matches tokens.css `.speedui-theme-dark`. */
export const darkTokens: ThemeTokens = {
  ...lightTokens,
  bg: "15 23 42",
  surface: "30 41 59",
  fg: "248 250 252",
  muted: "148 163 184",
  border: "51 65 85",
  danger: "248 113 113",
  dangerFg: "15 23 42",
};

/**
 * Map a ThemeTokens key to its CSS custom property name.
 * Used by ThemeProvider and component theme-prop handling.
 */
export const tokenToCssVar: Record<keyof ThemeTokens, string> = {
  primary: "--speedui-primary",
  primaryFg: "--speedui-primary-fg",
  bg: "--speedui-bg",
  surface: "--speedui-surface",
  fg: "--speedui-fg",
  muted: "--speedui-muted",
  border: "--speedui-border",
  danger: "--speedui-danger",
  dangerFg: "--speedui-danger-fg",
  radius: "--speedui-radius",
  font: "--speedui-font",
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