/**
 * Badge — small label/pill for status, tags, counts.
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import type { BadgeProps, BadgeVariant, BadgeSize } from "./Badge.types";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary-soft text-primary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-surface-muted text-muted",
};

const dotClasses: Record<BadgeVariant, string> = {
  default: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  neutral: "bg-muted",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-1.5 py-0.5 text-[10px]",
  md: "px-2 py-0.5 text-xs",
};

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = "default", size = "md", dot = false, className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {dot && (
        <span
          className={cn(
            "inline-block size-1.5 rounded-full",
            dotClasses[variant],
          )}
          aria-hidden="true"
        />
      )}
      {children as ReactNode}
    </span>
  );
});

export { Badge };