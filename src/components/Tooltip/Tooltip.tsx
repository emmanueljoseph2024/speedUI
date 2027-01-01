/**
 * Tooltip — small floating label shown on hover/focus.
 *
 * Positioning is relative to the trigger element. No portal —
 * rendered inline, positioned absolutely within a wrapper span.
 * Works on hover (desktop) and focus (keyboard).
 *
 * Handlers are chained (not overwritten) so the trigger's own
 * onMouseEnter/onFocus/onBlur still fire if it has them.
 * Each tooltip gets a unique id so aria-describedby is correct.
 */

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../core/utils/cn";
import type { TooltipProps, TooltipSide } from "./Tooltip.types";

const sideClasses: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
};

export function Tooltip({
  content,
  children,
  side = "top",
  delayMs = 300,
  disabled = false,
}: TooltipProps): ReactNode {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useId();

  // Clean up the timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleOpen = () => {
    if (disabled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setOpen(true), delayMs);
  };

  const cancelOpen = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(false);
  };

  // Chain the trigger's own handlers with ours — both fire
  const triggerProps = {
    onMouseEnter: (e: MouseEvent) => {
      const original = (children as ReactElement<{ onMouseEnter?: (e: MouseEvent) => void }>).props
        .onMouseEnter;
      original?.(e);
      scheduleOpen();
    },
    onMouseLeave: (e: MouseEvent) => {
      const original = (children as ReactElement<{ onMouseLeave?: (e: MouseEvent) => void }>).props
        .onMouseLeave;
      original?.(e);
      cancelOpen();
    },
    onFocus: (e: MouseEvent) => {
      const original = (children as ReactElement<{ onFocus?: (e: MouseEvent) => void }>).props
        .onFocus;
      original?.(e);
      scheduleOpen();
    },
    onBlur: (e: MouseEvent) => {
      const original = (children as ReactElement<{ onBlur?: (e: MouseEvent) => void }>).props
        .onBlur;
      original?.(e);
      cancelOpen();
    },
    "aria-describedby": open ? tooltipId : undefined,
  };

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<typeof triggerProps>, triggerProps)
    : children;

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={scheduleOpen}
      onMouseLeave={cancelOpen}
    >
      {trigger}
      {open && (
        <span
          role="tooltip"
          id={tooltipId}
          className={cn(
            "absolute z-50 whitespace-nowrap rounded px-2 py-1 text-xs",
            "bg-fg text-bg shadow-md",
            "speedui-animate-fade-in",
            "pointer-events-none",
            sideClasses[side],
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}