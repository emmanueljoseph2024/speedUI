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
        // Elevated cards get a shadow that lifts on hover — subtle
        // interactivity signal for clickable cards (dashboard tiles,
        // pricing cards, stat cards).
        elevated &&
          "shadow-sm transition-shadow duration-200 ease-out hover:shadow-md",
        className,
      )}
      {...rest}
    >
      {header && (
        <div className="border-b border-border px-6 py-4">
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