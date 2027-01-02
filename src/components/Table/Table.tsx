/**
 * Table — data-driven table with column definitions and row data.
 *
 * Simple, accessible table — uses semantic <table>/<thead>/<tbody>.
 * Horizontal scroll on overflow. Empty state when no rows.
 * Column `render` allows custom cell content.
 */

import type { ReactNode } from "react";
import { cn } from "../../core/utils/cn";
import type { TableProps, TableColumn } from "./Table.types";

function defaultRowKey(row: unknown, index: number): string | number {
  if (typeof row === "object" && row !== null && "id" in row) {
    const id = (row as { id: unknown }).id;
    if (typeof id === "string" || typeof id === "number") return id;
  }
  return index;
}

function getCellValue<T>(row: T, key: string): unknown {
  if (typeof row === "object" && row !== null && key in row) {
    return (row as Record<string, unknown>)[key];
  }
  return undefined;
}

const alignClasses: Record<"left" | "center" | "right", string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function Table<T = Record<string, unknown>>({
  columns,
  rows,
  getRowKey,
  emptyMessage = "No data",
  caption,
  className,
  actions,
}: TableProps<T>): ReactNode {
  const keyFn = getRowKey ?? defaultRowKey;

  return (
    <div className={cn("w-full", className)}>
      {(caption || actions) && (
        <div className="flex items-center justify-between mb-3">
          {caption && (
            <div className="text-sm font-medium text-fg">{caption}</div>
          )}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="w-full overflow-auto rounded-lg border border-border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-surface-muted">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={cn(
                    "border-b border-border px-3 py-2.5 font-medium text-muted",
                    alignClasses[col.align ?? "left"],
                  )}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-3 py-12 text-center text-sm text-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => (
                <tr
                  key={keyFn(row, rowIndex)}
                  className="border-b border-border last:border-0 transition-colors duration-150 hover:bg-surface-muted"
                >
                  {columns.map((col) => (
                    <Cell key={col.key} row={row} column={col} />
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Cell<T>({ row, column }: { row: T; column: TableColumn<T> }): ReactNode {
  const value = getCellValue(row, column.key);
  const content = column.render ? column.render(value, row) : String(value ?? "");
  return (
    <td
      className={cn(
        "px-3 py-2.5 text-fg",
        alignClasses[column.align ?? "left"],
      )}
    >
      {content}
    </td>
  );
}