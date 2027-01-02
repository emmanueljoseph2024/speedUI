import type { ReactNode } from "react";

export interface DropdownProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state (uncontrolled). */
  defaultOpen?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
  className?: string;
}

export interface DropdownTriggerProps {
  children: ReactNode;
  className?: string;
}

export interface DropdownContentProps {
  children: ReactNode;
  className?: string;
  /** Which side to align. Default: "start" (left edge). */
  align?: "start" | "end";
}

export interface DropdownItemProps {
  children: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  className?: string;
}