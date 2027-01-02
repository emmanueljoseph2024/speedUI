/**
 * Modal — accessible dialog with portal, focus trap, escape, scroll lock.
 *
 * - Renders into document.body via ReactDOM.createPortal
 * - Traps focus inside the dialog (Tab cycles)
 * - Closes on Escape and (optionally) backdrop click
 * - Locks body scroll when open
 * - ARIA: role="dialog", aria-modal, aria-labelledby
 */

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../core/utils/cn";
import type { ModalProps } from "./Modal.types";

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
} as const;

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  size = "md",
  className,
}: ModalProps): ReactNode {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();

  // Escape to close
  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, closeOnEscape, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  // Focus trap — Tab cycles within the dialog
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusables = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled"));

    // Focus the first focusable element on open
    const first = focusables()[0];
    first?.focus();

    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === firstItem || !dialog.contains(active)) {
          e.preventDefault();
          lastItem.focus();
        }
      } else {
        if (active === lastItem || !dialog.contains(active)) {
          e.preventDefault();
          firstItem.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  if (!open) return null;

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 speedui-animate-fade-in"
        onClick={closeOnBackdropClick ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        className={cn(
          "relative z-10 w-full rounded-lg border border-border bg-bg p-6 shadow-xl",
          "speedui-animate-scale-in",
          sizeClasses[size],
          className,
        )}
      >
        {(title || description) && (
          <div className="mb-4">
            {title && (
              <h2
                id={titleId}
                className="text-lg font-semibold text-fg"
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                id={descId}
                className="mt-1 text-sm text-muted"
              >
                {description}
              </p>
            )}
          </div>
        )}

        <div>{children}</div>

        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}