import type { ReactNode } from "react";
import type { Theme, RenderLink } from "../../core/utils/types";
import type { LoginCredentials } from "./Login.defaults";

export interface LoginProps {
  /** Title above the form. Default: "Welcome back". */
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
   * A thrown error or rejected promise moves the form into error state.
   */
  onSubmit?: (credentials: LoginCredentials) => void | Promise<void>;

  /** Called after the demo simulation completes (no onSubmit) or onSubmit resolves. */
  onSuccess?: (credentials: LoginCredentials) => void;

  /** Called when onSubmit rejects. */
  onError?: (error: unknown) => void;

  /** Href for the "Forgot password?" link. Default: "#". */
  forgotPasswordHref?: string;
  /** Href for the "Sign up" link. Default: "#". */
  signupHref?: string;

  /** Hide the "Remember me" checkbox. Default: shown. */
  hideRememberMe?: boolean;
  /** Hide the "Forgot password?" link. Default: shown. */
  hideForgotPassword?: boolean;
  /** Hide the signup footer prompt. Default: shown. */
  hideSignupPrompt?: boolean;

  /** Router integration hook — passed through to all internal links. */
  renderLink?: RenderLink;

  /** Custom content injected into the form area, above the submit button. */
  children?: ReactNode;

  /** Custom content replacing the footer region entirely. */
  footer?: ReactNode;

  /** Additional action area below the form, above the footer. */
  actions?: ReactNode;

  /** Root escape-hatch className. */
  className?: string;
}