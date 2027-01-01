import type { SelectHTMLAttributes } from "react";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Options to render as <option> elements. */
  options: SelectOption[];
  /** Visual size. */
  size?: SelectSize;
  /** Error state — red border + aria-invalid. */
  invalid?: boolean;
  /** Placeholder option (shown as disabled default when no value is set). */
  placeholder?: string;
}