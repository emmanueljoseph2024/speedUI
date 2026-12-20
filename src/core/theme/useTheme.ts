/**
 * Access the current theme context.
 *
 * Returns a sensible default when called outside a ThemeProvider,
 * so components that need theme values never crash — Law 5
 * (self-contained) applies to theme too.
 */

import { useContext } from "react";
import { ThemeContext, type ThemeContextValue } from "./ThemeProvider";
import { darkTokens, lightTokens } from "./tokens";
import type { Theme, ThemeTokens } from "../utils/types";

const defaultContext: ThemeContextValue = {
  tokens: lightTokens,
  isDark: false,
  resolveTheme: (t?: Theme): ThemeTokens => {
    if (!t || t === "light") return lightTokens;
    if (t === "dark") return darkTokens;
    return { ...lightTokens, ...t };
  },
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  return ctx ?? defaultContext;
}