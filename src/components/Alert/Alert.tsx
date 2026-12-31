/**
 * Alert — inline status message with optional title, icon, and dismiss.
 *
 * Uses the semantic tokens (success-soft, warning-soft, danger-soft,
 * primary-soft) for tinted backgrounds — modern SaaS style, not solid
 * color fills. Animates in with a gentle slide-up on mount.
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import type { AlertProps, AlertVariant } from "./Alert.types";

const variantClasses: Record<AlertVariant, string> = {
  info: "border-primary/40 bg-primary-soft text-fg",
  success: "border-success/40 bg-success-soft text-fg",
  warning: "border-warning/40 bg-warning-soft text-fg",
  danger: "border-danger/40 bg-danger-soft text-fg",
};

const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { variant = "info", title, icon, onDismiss, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded border p-4 text-sm",
        "speedui-animate-slide-up",
        variantClasses[variant],
        className,
      )}
      {...rest}
    >
      {icon && (
        <span className="mt-0.5 shrink-0">{icon as ReactNode}</span>
      )}
      <div className="flex-1 min-w-0">
        {title && <p className="font-medium">{title}</p>}
        {children && (
          <div className={title ? "mt-1 text-muted" : ""}>{children}</div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className={cn(
            "ml-2 shrink-0 rounded p-1 text-muted hover:text-fg",
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          )}
          aria-label="Dismiss alert"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="size-4"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M4.28 4.22a.75.75 0 0 1 1.06 0L10 8.94l4.66-4.72a.75.75 0 1 1 1.08 1.06L11.06 10l4.68 4.72a.75.75 0 0 1-1.08 1.06L10 11.06l-4.66 4.72a.75.75 0 1 1-1.08-1.06L8.94 10 4.26 5.28a.75.75 0 0 1 .02-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
});

export { Alert };