/**
 * Button — the primary interactive atom.
 *
 * Variants: primary | secondary | ghost | danger
 * Sizes:    sm | md | lg
 *
 * All styling uses tokens via CSS custom properties so it inherits
 * the theme from <ThemeProvider> or a parent `theme` prop.
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import type { ButtonProps, ButtonVariant, ButtonSize } from "./Button.types";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-[rgb(var(--speedui-primary-fg))] " +
    "hover:bg-primary-hover " +
    "focus-visible:ring-primary",
  secondary:
    "bg-surface text-fg border border-border " +
    "hover:bg-surface-muted hover:border-border-strong " +
    "focus-visible:ring-primary",
  ghost:
    "bg-transparent text-fg " +
    "hover:bg-surface-muted " +
    "focus-visible:ring-primary",
  danger:
    "bg-danger text-[rgb(var(--speedui-danger-fg))] " +
    "hover:bg-danger/90 " +
    "focus-visible:ring-danger",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded font-medium " +
  // Color transitions for hover/focus
  "transition-colors duration-150 ease-out " +
  // Press feedback — subtle scale down on click
  "active:scale-[0.98] transition-transform " +
  // Focus ring (keyboard only)
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  // Disabled state
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none " +
  "whitespace-nowrap select-none";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className,
    children,
    disabled,
    type = "button",
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className,
      )}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span
          className="inline-block size-4 speedui-animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}
      {children as ReactNode}
      {!loading && rightIcon}
    </button>
  );
});

export { Button };