/**
 * App-wide theme context.
 *
 * Usage:
 *   <ThemeProvider theme="dark">
 *     <App />
 *   </ThemeProvider>
 *
 *   <ThemeProvider theme={{ primary: "139 92 246" }}>
 *     <App />
 *   </ThemeProvider>
 *
 * A component's own `theme` prop overrides the provider for that
 * subtree — the provider is the default, the prop is the per-instance
 * escape hatch.
 */

import { createContext, useMemo, type ReactNode } from "react";
import type { Theme, ThemeTokens } from "../utils/types";
import { darkTokens, lightTokens, tokensToStyle } from "./tokens";

export interface ThemeContextValue {
  /** The resolved tokens in effect for this subtree. */
  tokens: ThemeTokens;
  /** True when the dark preset is active. */
  isDark: boolean;
  /** Resolve a Theme value (from a prop) into concrete tokens. */
  resolveTheme: (theme?: Theme) => ThemeTokens;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  /** Default theme for the subtree. */
  theme?: Theme;
  children: ReactNode;
}

/**
 * Resolve a Theme value into concrete tokens.
 * Module-level so it can be referenced in useMemo dependencies
 * without re-creating on every render.
 */
function resolveThemeTokens(theme: Theme | undefined): ThemeTokens {
  if (!theme || theme === "light") return lightTokens;
  if (theme === "dark") return darkTokens;
  // Partial<ThemeTokens> override — merge onto the base.
  // The base is "light" because we can't know the parent's resolved
  // theme here; the provider's own theme prop is what we override.
  return { ...lightTokens, ...theme };
}

export function ThemeProvider({
  theme = "light",
  children,
}: ThemeProviderProps): ReactNode {
  // Compute the resolved tokens once per render, outside useMemo,
  // so both the context value and the style wrapper can reference it.
  const tokens = resolveThemeTokens(theme);

  const value = useMemo<ThemeContextValue>(() => {
    return {
      tokens,
      isDark: theme === "dark",
      resolveTheme: resolveThemeTokens,
    };
  }, [theme, tokens]);

  // Apply the resolved tokens as CSS custom properties on a wrapper
  // element, so every descendant reads the right values. Also apply
  // the `.speedui-theme-dark` class when the dark preset is active.
  const style = tokensToStyle(tokens);
  const className = theme === "dark" ? "speedui-theme-dark" : undefined;

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={className}
        style={style}
        data-speedui-theme={theme === "dark" ? "dark" : "light"}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}