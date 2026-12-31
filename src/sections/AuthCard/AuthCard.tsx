/**
 * AuthCard — the shared shell for authentication pages.
 *
 * Layout:
 *   ┌─────────────────────────────────┐
 *   │   [logo]                         │
 *   │   Title                          │
 *   │   Subtitle                       │
 *   │   ─────────────────              │
 *   │   children  (typically a form)   │
 *   │   actions                        │
 *   │   ─────────────────              │
 *   │   footer  (e.g. "Sign up" link)  │
 *   └─────────────────────────────────┘
 *
 * Owns layout and appearance. Does NOT own:
 *   - form state (that's useForm)
 *   - validation logic
 *   - navigation logic (that's the page)
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import { tokensToStyle } from "../../core/theme/tokens";
import { useTheme } from "../../core/theme";
import { darkTokens, lightTokens } from "../../core/theme/tokens";
import type { Theme } from "../../core/utils/types";
import type { AuthCardProps } from "./AuthCard.types";

/** Resolve a Theme prop into concrete tokens + a dark-mode class. */
function resolveTheme(theme: Theme | undefined): {
  tokens: ReturnType<typeof useTheme>["tokens"];
  isDark: boolean;
} {
  if (!theme) {
    // No override — inherit from ThemeProvider via useTheme below.
    // Return a sentinel that the component will skip merging.
    return { tokens: lightTokens, isDark: false };
  }
  if (theme === "light") return { tokens: lightTokens, isDark: false };
  if (theme === "dark") return { tokens: darkTokens, isDark: true };
  // Partial override — resolve against the current context (see below)
  return { tokens: { ...lightTokens, ...theme }, isDark: false };
}

const AuthCard = forwardRef<HTMLDivElement, AuthCardProps>(function AuthCard(
  {
    title,
    subtitle,
    logo,
    footer,
    actions,
    header,
    children,
    theme,
    className,
    titleLevel = 1,
  },
  ref,
) {
  const contextTheme = useTheme();

  // When a `theme` prop is provided, compute tokens locally (overriding
  // context). When not provided, fall back to context values.
  const explicit = theme !== undefined ? resolveTheme(theme) : null;
  const style = explicit ? tokensToStyle(explicit.tokens) : undefined;
  const isDark = explicit ? explicit.isDark : contextTheme.isDark;
  const themeClass = isDark ? "speedui-theme-dark" : undefined;

  // Render title as the requested heading level.
  const TitleTag = `h${titleLevel}` as "h1" | "h2" | "h3";

  // Render the logo. Strings become <img>. ReactNode renders as-is.
  const logoNode: ReactNode =
    typeof logo === "string" ? (
      <img
        src={logo}
        alt=""
        className="mx-auto mb-4 h-10 w-auto"
        aria-hidden="true"
      />
    ) : (
      logo
    );

  return (
    <div
      className={cn(
        // Full-viewport layout. The page background is slightly tinted
        // (bg-surface) so the white card lifts off it with depth —
        // the classic SaaS auth pattern. In dark mode the tokens swap
        // roles: page = slate-800, card = slate-900. Deliberate — in
        // dark UIs, an "inset" card reads better than a "lifted" one.
        "min-h-screen w-full bg-surface text-fg flex items-center justify-center px-4 py-12",
        themeClass,
        className,
      )}
      style={style}
      data-speedui-auth-card=""
    >
      <div
        ref={ref}
        className={cn(
          // Card: max-w-md (~28rem) is the auth sweet spot.
          // shadow-lg lifts it off the tinted background.
          "w-full max-w-md rounded-lg border border-border bg-bg p-8 shadow-lg",
          // Subtle entrance — the whole card fades + slides up on mount.
          "speedui-animate-slide-up",
        )}
      >
        {header ? (
          header
        ) : (
          <>
            {logoNode}
            {title && (
              <TitleTag className="text-center text-2xl font-semibold tracking-tight text-fg">
                {title}
              </TitleTag>
            )}
            {subtitle && (
              <p className="mt-1 text-center text-sm text-muted">{subtitle}</p>
            )}
          </>
        )}

        <div className="mt-6">{children as ReactNode}</div>

        {actions && <div className="mt-4">{actions as ReactNode}</div>}

        {footer && (
          <div className="mt-6 border-t border-border pt-4 text-center text-sm text-muted">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
});

export { AuthCard };