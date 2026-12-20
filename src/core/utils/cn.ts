/**
 * Class-merge utility.
 *
 * Combines clsx (conditional class names) with tailwind-merge
 * (resolves conflicting Tailwind classes — the last one wins).
 *
 * Examples:
 *   cn("px-4", "px-2")             → "px-2"
 *   cn("px-4", isActive && "py-2") → "px-4 py-2" (when isActive)
 *   cn("text-fg", undefined)       → "text-fg"
 */

import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}