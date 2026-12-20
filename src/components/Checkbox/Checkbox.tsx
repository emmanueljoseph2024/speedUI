/**
 * Checkbox — checkbox with optional inline label.
 */

import { forwardRef, useId } from "react";
import { cn } from "../../core/utils/cn";
import type { CheckboxProps } from "./Checkbox.types";

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, id, ...rest },
  ref,
) {
  // useId ensures the input/label pair has a stable, unique id even
  // if the consumer doesn't pass one. Multiple checkboxes on one page
  // don't collide.
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "inline-flex items-center gap-2 cursor-pointer select-none",
        "text-sm text-fg",
        rest.disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className={cn(
          "size-4 rounded border-border text-primary",
          "focus-visible:outline-none focus-visible:ring-2 " +
            "focus-visible:ring-primary focus-visible:ring-offset-1 " +
            "focus-visible:ring-offset-bg",
          "accent-[rgb(var(--speedui-primary))]",
          "disabled:cursor-not-allowed",
        )}
        {...rest}
      />
      {label && <span>{label}</span>}
    </label>
  );
});

export { Checkbox };