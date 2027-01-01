import type { ReactNode } from "react";
import type { Theme, RenderLink } from "../../core/utils/types";
import type {
  PasswordResetRequest,
  PasswordResetConfirm,
} from "./PasswordReset.defaults";

export interface PasswordResetProps {
  /** Per-instance theme override. */
  theme?: Theme;
  /** Logo above the title. Accepts URL or element. */
  logo?: ReactNode | string;

  /** Step 1: user submits their email to request a reset link. */
  onRequestReset?: (req: PasswordResetRequest) => void | Promise<void>;
  /** Step 2: user submits their new password. */
  onResetPassword?: (req: PasswordResetConfirm) => void | Promise<void>;

  /** Called when either step completes. */
  onSuccess?: () => void;
  /** Called when either step rejects. */
  onError?: (error: unknown) => void;

  /** Href for the "Sign in" link on step 1. Default: "#". */
  signinHref?: string;
  /** Href for the "Back to sign in" link on step 2's success state. */
  signinDoneHref?: string;
  /** Hide the signin prompt on step 1. */
  hideSigninPrompt?: boolean;

  /** Router integration hook. */
  renderLink?: RenderLink;

  /** Root escape-hatch className. */
  className?: string;
}