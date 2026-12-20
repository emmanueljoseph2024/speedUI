import type { HTMLAttributes, ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  title?: ReactNode;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** When provided, renders a dismiss button. */
  onDismiss?: () => void;
}