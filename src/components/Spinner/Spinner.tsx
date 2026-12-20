/**
 * Spinner — loading indicator.
 *
 * Uses `role="status"` + `aria-label` so assistive technology
 * announces the loading state. The visual is aria-hidden to
 * avoid double announcement.
 */

import { forwardRef } from "react";
import { cn } from "../../core/utils/cn";
import type { SpinnerProps, SpinnerSize } from "./Spinner.types";

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-[3px]",
};

const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = "md", label = "Loading", className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("inline-flex items-center justify-center", className)}
      {...rest}
    >
      <span
        className={cn(
          "animate-spin rounded-full border-current border-t-transparent text-primary",
          sizeClasses[size],
        )}
        aria-hidden="true"
      />
    </span>
  );
});

export { Spinner };