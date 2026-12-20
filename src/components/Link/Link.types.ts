import type { LinkProps as CoreLinkProps, RenderLink } from "../../core/utils/types";
import type { ReactNode } from "react";

export interface LinkProps extends Omit<CoreLinkProps, "children"> {
  children?: ReactNode;
  /** Router integration. Defaults to a plain `<a>`. */
  renderLink?: RenderLink;
  /** Underline variant. */
  underline?: boolean;
}