/**
 * Default text for PasswordReset — both steps.
 */

export const PASSWORD_RESET_DEFAULTS = {
  // Step 1 — request
  title: "Reset your password",
  subtitle: "Enter your email and we'll send you a reset link",
  emailLabel: "Email",
  emailPlaceholder: "you@example.com",
  requestSubmitLabel: "Send reset link",
  requestSubmittingLabel: "Sending…",
  backToSignInPrompt: "Remembered your password?",
  backToSignInLabel: "Sign in",
  backToSignInHref: "#",

  // Step 1 success
  sentTitle: "Check your email.",
  sentMessage: "We sent a reset link to your inbox. This is a demo — nothing was actually sent.",
  continueLabel: "Continue to set new password",

  // Step 2 — confirm
  confirmTitle: "Set a new password",
  confirmSubtitle: "Choose a new password for your account",
  newPasswordLabel: "New password",
  newPasswordPlaceholder: "••••••••",
  confirmPasswordLabel: "Confirm new password",
  confirmPasswordPlaceholder: "••••••••",
  confirmSubmitLabel: "Reset password",
  confirmSubmittingLabel: "Resetting…",

  // Step 2 success
  doneTitle: "Password reset.",
  doneMessage: "You can now sign in with your new password. This is a demo — nothing was changed.",
  doneBackLabel: "Back to sign in",
} as const;

/** Step 1 output — the email address to send a reset link to. */
export interface PasswordResetRequest {
  email: string;
}

/** Step 2 output — the new password to set. */
export interface PasswordResetConfirm {
  newPassword: string;
  confirmPassword: string;
}