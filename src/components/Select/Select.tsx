/**
 * Select — native <select> styled to match the design system.
 *
 * Renders a native select element — keyboard accessibility,
 * mobile picker, and browser autofill all work automatically.
 *
 * A custom chevron is rendered in the trailing area — the native
 * dropdown arrow is hidden by `appearance-none`, and without a
 * custom one the field looks like a text input.
 */

import { forwardRef } from "react";
import { cn } from "../../core/utils/cn";
import type { SelectProps, SelectSize } from "./Select.types";

const sizeClasses: Record<SelectSize, string> = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3 text-sm",
  lg: "h-12 px-4 text-base",
};

const chevronSizeClasses: Record<SelectSize, string> = {
  sm: "size-3.5 right-2.5",
  md: "size-4 right-3",
  lg: "size-4 right-3.5",
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, size = "md", invalid = false, placeholder, className, ...rest },
  ref,
) {
  const borderClass = invalid
    ? "border-danger hover:border-danger focus-visible:ring-danger"
    : "border-border hover:border-border-strong";

  return (
    <div className="relative inline-flex w-full items-center">
      <select
        ref={ref}
        className={cn(
          "w-full rounded border bg-bg text-fg appearance-none cursor-pointer",
          "transition-[border-color,box-shadow] duration-150 ease-out",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          "focus-visible:ring-offset-1 focus-visible:ring-offset-bg",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          borderClass,
          sizeClasses[size],
          "pr-8",
          className,
        )}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      {/* Custom chevron — replaces the native arrow hidden by appearance-none */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={cn(
          "pointer-events-none absolute text-muted",
          chevronSizeClasses[size],
        )}
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
});

export { Select };