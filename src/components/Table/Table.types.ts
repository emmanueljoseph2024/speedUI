import type { ReactNode } from "react";

export interface TableColumn<T = unknown> {
  /** Stable column key (matches a field in the row object). */
  key: string;
  /** Column header label. */
  header: ReactNode;
  /** Optional custom cell renderer. Falls back to `row[key]` as text. */
  render?: (value: unknown, row: T) => ReactNode;
  /** Optional cell alignment. */
  align?: "left" | "center" | "right";
  /** Optional column width. */
  width?: string;
}

export interface TableProps<T = Record<string, unknown>> {
  /** Column definitions. */
  columns: TableColumn<T>[];
  /** Row data. Each row is an object — must have an `id` or a `getRowKey` function. */
  rows: T[];
  /** Derive a stable key for a row. Default: `row.id` if present. */
  getRowKey?: (row: T, index: number) => string | number;
  /** Message shown when `rows` is empty. Default: "No data". */
  emptyMessage?: ReactNode;
  /** Optional caption (visible or screen-reader-only). */
  caption?: ReactNode;
  /** Optional className for the outer wrapper. */
  className?: string;
  /** Rendered inline with the caption — e.g. a "New" button. */
  actions?: ReactNode;
}