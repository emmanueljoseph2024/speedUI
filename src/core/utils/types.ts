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
 * A complete set of design tokens as resolved values (CSS custom
 * properties reference these). Keys mirror the `--speedui-*` names
 * without the prefix.
 */
export interface ThemeTokens {
  primary: string;
  primaryFg: string;
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  border: string;
  danger: string;
  dangerFg: string;
  radius: string;
  font: string;
}

/**
 * The `theme` prop value on any component.
 *   "light" | "dark"  — preset
 *   Partial<ThemeTokens> — per-instance overrides
 */
export type Theme = "light" | "dark" | Partial<ThemeTokens>;