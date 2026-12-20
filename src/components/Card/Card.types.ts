import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional header (rendered above children). */
  header?: ReactNode;
  /** Optional footer (rendered below children). */
  footer?: ReactNode;
  /** Padding preset. */
  padding?: "none" | "sm" | "md" | "lg";
  /** Adds subtle shadow. */
  elevated?: boolean;
}