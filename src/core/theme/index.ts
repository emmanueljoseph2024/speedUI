/**
 * Barrel export for the theme module.
 * Kept separate from `src/index.ts` (the public surface) so
 * core modules can import from `./theme` without touching the
 * public API.
 */

export { ThemeProvider, ThemeContext, type ThemeProviderProps, type ThemeContextValue } from "./ThemeProvider";
export { useTheme } from "./useTheme";
export { lightTokens, darkTokens, tokenToCssVar, tokensToStyle } from "./tokens";