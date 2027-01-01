import type { ReactNode } from "react";

export type TooltipSide = "top" | "right" | "bottom" | "left";

export interface TooltipProps {
  /** The tooltip content shown on hover/focus. */
  content: ReactNode;
  /** The trigger element. Must accept ref + events (a native element or a forwardRef component). */
  children: ReactNode;
  /** Which side of the trigger to show on. Default: "top". */
  side?: TooltipSide;
  /** Delay in ms before showing. Default: 300. */
  delayMs?: number;
  /** Disable the tooltip entirely. */
  disabled?: boolean;
}