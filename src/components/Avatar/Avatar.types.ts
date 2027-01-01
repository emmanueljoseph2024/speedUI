import type { HTMLAttributes } from "react";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "offline" | "away";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Image URL. */
  src?: string;
  /** Alt text — also used to derive initials if `fallback` is not provided. */
  alt?: string;
  /** Fallback text (usually initials) shown when no image or image fails. */
  fallback?: string;
  /** Size preset. */
  size?: AvatarSize;
  /** Optional status dot in the corner. */
  status?: AvatarStatus;
}