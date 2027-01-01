import type { ReactNode } from "react";
import type { Theme, RenderLink } from "../../core/utils/types";
import type { SignupCredentials } from "./Signup.defaults";

export interface SignupProps {
  /** Title above the form. */
  title?: ReactNode;
  /** Subtitle under the title. */
  subtitle?: ReactNode;
  /** Logo above the title. Accepts URL or element. */
  logo?: ReactNode | string;
  /** Per-instance theme override. */
  theme?: Theme;

  /**
   * Submit handler. When provided, replaces the demo simulation.
   * Receives validated credentials. May be sync or async.
   */
  onSubmit?: (credentials: SignupCredentials) => void | Promise<void>;

  /** Called after the demo simulation completes (no onSubmit) or onSubmit resolves. */
  onSuccess?: (credentials: SignupCredentials) => void;

  /** Called when onSubmit rejects. */
  onError?: (error: unknown) => void;

  /** Href for the "Sign in" link. Default: "#". */
  signinHref?: string;

  /** Hide the "Sign in" footer prompt. */
  hideSigninPrompt?: boolean;

  /** Router integration hook — passed through to internal links. */
  renderLink?: RenderLink;

  /** Additional content injected into the form area, above the submit button. */
  children?: ReactNode;

  /** Custom content replacing the footer region entirely. */
  footer?: ReactNode;

  /** Additional action area below the form, above the footer. */
  actions?: ReactNode;

  /** Root escape-hatch className. */
  className?: string;
}