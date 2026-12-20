/**
 * Card — a surface container with optional header/footer slots.
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import type { CardProps } from "./Card.types";

const paddingClasses = {
  none: "",
  sm: "p-3",
  md: "p-6",
  lg: "p-8",
} as const;

const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    header,
    footer,
    padding = "md",
    elevated = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-border bg-bg text-fg",
        elevated && "shadow-sm",
        className,
      )}
      {...rest}
    >
      {header && (
        <div
          className={cn(
            "border-b border-border",
            padding === "none" ? "px-6 py-4" : "px-6 py-4",
          )}
        >
          {header as ReactNode}
        </div>
      )}
      <div className={paddingClasses[padding]}>{children}</div>
      {footer && (
        <div className="border-t border-border px-6 py-4">{footer}</div>
      )}
    </div>
  );
});

export { Card };