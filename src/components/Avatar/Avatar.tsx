/**
 * Avatar — user avatar with image + initials fallback + optional status dot.
 */

import { forwardRef, useState } from "react";
import { cn } from "../../core/utils/cn";
import type { AvatarProps, AvatarSize, AvatarStatus } from "./Avatar.types";

const sizeClasses: Record<AvatarSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-lg",
};

const statusDotClasses: Record<AvatarStatus, string> = {
  online: "bg-success",
  offline: "bg-muted",
  away: "bg-warning",
};

/** Derive initials from a name string — "Jane Doe" → "JD", "Jane" → "J". */
function deriveInitials(name: string | undefined): string {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, fallback, size = "md", status, className, ...rest },
  ref,
) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = src && !imageFailed;
  const displayText = fallback ?? deriveInitials(alt);

  return (
    <span
      ref={ref}
      className={cn(
        "relative inline-flex items-center justify-center shrink-0",
        "rounded-full bg-primary-soft text-primary font-semibold",
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? ""}
          className="size-full rounded-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-label={alt ?? "Avatar"}>{displayText}</span>
      )}
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 size-2.5 rounded-full",
            "border-2 border-bg",
            statusDotClasses[status],
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </span>
  );
});

export { Avatar };