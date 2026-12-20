import type { InputHTMLAttributes, ReactNode } from "react";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visual size. */
  size?: InputSize;
  /** Error state — red border + aria-invalid. */
  invalid?: boolean;
  /** Optional leading element (icon). */
  leftSlot?: ReactNode;
  /** Optional trailing element (visibility toggle, etc.). */
  rightSlot?: ReactNode;
}