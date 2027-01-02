import type { ReactNode } from "react";

export interface ModalProps {
  /** Whether the modal is open. */
  open: boolean;
  /** Called when the modal should close (Escape, backdrop click, close button). */
  onClose: () => void;
  /** Optional title — renders in the header. */
  title?: ReactNode;
  /** Optional description shown under the title. */
  description?: ReactNode;
  /** Modal body content. */
  children: ReactNode;
  /** Optional footer actions. */
  footer?: ReactNode;
  /** Close when clicking the backdrop. Default: true. */
  closeOnBackdropClick?: boolean;
  /** Close when Escape is pressed. Default: true. */
  closeOnEscape?: boolean;
  /** Size preset. */
  size?: "sm" | "md" | "lg";
  /** Escape hatch className for the dialog panel. */
  className?: string;
}