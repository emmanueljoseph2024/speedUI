/**
 * Link — anchor with optional router integration.
 *
 * The `renderLink` prop is the mechanism for adapting to any router
 * (React Router, Next, TanStack) without the library knowing about it.
 * Default: plain `<a>` — Law 5 (self-contained).
 */

import { forwardRef } from "react";
import { cn } from "../../core/utils/cn";
import type { LinkProps } from "./Link.types";
import type { LinkProps as CoreLinkProps } from "../../core/utils/types";
import type { ReactNode } from "react";

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { renderLink, underline = true, className, children, ...rest },
  ref,
) {
  const linkClass = cn(
    "text-primary hover:text-primary-hover " +
      "transition-colors duration-150 ease-out " +
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded",
    underline && "underline underline-offset-2",
    className,
  );

  if (renderLink) {
    // Consumer supplies their own element (React Router's Link, Next's Link, etc.).
    // We pass href, className, and ref through the renderLink contract.
    return (
      <>
        {renderLink({
          className: linkClass,
          ...rest,
          // Merge ref for consumers who need it — RTK and other libraries
          // access it via the DOM ref; LinkProps is an <a> props contract.
          ...(ref ? { ref } : {}),
          children: children as ReactNode,
        } as CoreLinkProps)}
      </>
    );
  }

  return (
    <a ref={ref} className={linkClass} {...rest}>
      {children}
    </a>
  );
});

export { Link };