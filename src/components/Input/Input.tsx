/**
 * Input — the primary text input atom.
 */

import { forwardRef } from "react";
import { cn } from "../../core/utils/cn";
import type { InputProps, InputSize } from "./Input.types";

const sizeClasses: Record<InputSize, string> = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3 text-sm",
  lg: "h-12 px-4 text-base",
};

const baseClasses =
  "w-full rounded border bg-bg text-fg placeholder:text-muted " +
  // Smooth transitions on border + ring so focus/hover feel responsive
  "transition-[border-color,box-shadow] duration-150 ease-out " +
  // Hover border — subtle darkening signals interactivity
  "hover:border-border-strong " +
  // Focus ring
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
  "focus-visible:ring-offset-1 focus-visible:ring-offset-bg " +
  // Disabled
  "disabled:opacity-50 disabled:cursor-not-allowed";

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = "md",
    invalid = false,
    leftSlot,
    rightSlot,
    className,
    ...rest
  },
  ref,
) {
  const borderClass = invalid
    ? "border-danger hover:border-danger focus-visible:ring-danger"
    : "border-border";

  return (
    <div className="relative inline-flex w-full items-center">
      {leftSlot && (
        <span className="pointer-events-none absolute left-3 flex items-center text-muted">
          {leftSlot}
        </span>
      )}
      <input
        ref={ref}
        className={cn(
          baseClasses,
          borderClass,
          sizeClasses[size],
          leftSlot && "pl-10",
          rightSlot && "pr-10",
          className,
        )}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      {rightSlot && (
        <span className="absolute right-3 flex items-center text-muted">
          {rightSlot}
        </span>
      )}
    </div>
  );
});

export { Input };