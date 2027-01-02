/**
 * Dropdown — composed dropdown menu.
 *
 * API mirrors Radix:
 *   <Dropdown>
 *     <DropdownTrigger>Options</DropdownTrigger>
 *     <DropdownContent>
 *       <DropdownItem onSelect={...}>Edit</DropdownItem>
 *       <DropdownItem onSelect={...}>Delete</DropdownItem>
 *     </DropdownContent>
 *   </Dropdown>
 *
 * Closes on: item select, Escape, outside click.
 * Keyboard: arrow keys navigate items, Enter selects.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { cn } from "../../core/utils/cn";
import type {
  DropdownProps,
  DropdownTriggerProps,
  DropdownContentProps,
  DropdownItemProps,
} from "./Dropdown.types";

interface DropdownContextValue {
  open: boolean;
  setOpen: (o: boolean) => void;
  triggerRef: MutableRefObject<HTMLButtonElement | null>;
  contentRef: MutableRefObject<HTMLDivElement | null>;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext(): DropdownContextValue {
  const ctx = useContext(DropdownContext);
  if (!ctx)
    throw new Error("Dropdown components must be used inside <Dropdown>");
  return ctx;
}

export function Dropdown({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
}: DropdownProps): ReactNode {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const setOpen = useCallback(
    (o: boolean) => {
      if (!isControlled) setInternalOpen(o);
      onOpenChange?.(o);
    },
    [isControlled, onOpenChange],
  );

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        contentRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, setOpen]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, setOpen]);

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerRef, contentRef }}>
      <div className={cn("relative inline-block", className)}>{children}</div>
    </DropdownContext.Provider>
  );
}

export function DropdownTrigger({
  children,
  className,
}: DropdownTriggerProps): ReactNode {
  const ctx = useDropdownContext();

  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      aria-haspopup="menu"
      aria-expanded={ctx.open}
      onClick={() => ctx.setOpen(!ctx.open)}
      className={cn(
        "inline-flex items-center gap-1 rounded border border-border bg-bg px-3 py-2",
        "text-sm font-medium text-fg",
        "transition-colors duration-150 ease-out",
        "hover:border-border-strong hover:bg-surface-muted",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function DropdownContent({
  children,
  className,
  align = "start",
}: DropdownContentProps): ReactNode {
  const ctx = useDropdownContext();
  const ref = ctx.contentRef;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const content = ref.current;
    if (!content) return;
    const items = Array.from(
      content.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])'),
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1) return;

    let nextIndex = index;
    if (e.key === "ArrowDown") nextIndex = (index + 1) % items.length;
    else if (e.key === "ArrowUp")
      nextIndex = (index - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = items.length - 1;
    else return;

    e.preventDefault();
    items[nextIndex]?.focus();
  };

  // Focus first item when opened
  useEffect(() => {
    if (ctx.open) {
      const content = ref.current;
      const firstItem = content?.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not([disabled])',
      );
      firstItem?.focus();
    }
  }, [ctx.open, ref]);

  if (!ctx.open) return null;

  return (
    <div
      ref={ref}
      role="menu"
      onKeyDown={handleKeyDown}
      className={cn(
        "absolute z-50 mt-1 min-w-40 rounded-lg border border-border bg-bg p-1 shadow-lg",
        "speedui-animate-fade-in",
        align === "end" ? "right-0" : "left-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DropdownItem({
  children,
  onSelect,
  disabled = false,
  className,
}: DropdownItemProps): ReactNode {
  const ctx = useDropdownContext();

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={() => {
        onSelect?.();
        ctx.setOpen(false);
      }}
      className={cn(
        "flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm",
        "transition-colors duration-150 ease-out",
        "text-fg hover:bg-surface-muted",
        "focus-visible:outline-none focus-visible:bg-surface-muted",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      {children}
    </button>
  );
}