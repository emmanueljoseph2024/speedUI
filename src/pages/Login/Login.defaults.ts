/**
 * Default text and behavior for Login.
 *
 * Isolating defaults in a separate module serves three purposes:
 *   1. Zero-prop render is auditable — everything the page says
 *      without props lives here.
 *   2. Consumers who override one prop still see the rest of
 *      the copy above.
 *   3. Tests can import DEFAULTS and assert against them.
 */

export const LOGIN_DEFAULTS = {
  title: "Welcome back",
  subtitle: "Sign in to your account",
  emailLabel: "Email",
  emailPlaceholder: "you@example.com",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••",
  submitLabel: "Sign in",
  submittingLabel: "Signing in…",
  rememberMeLabel: "Remember me",
  forgotPasswordLabel: "Forgot password?",
  forgotPasswordHref: "#",
  signupPrompt: "Don't have an account?",
  signupLabel: "Sign up",
  signupHref: "#",
  successTitle: "You're in.",
  successMessage: "This is a demo — nothing was sent.",
} as const;

/** The fields a Login submission produces. */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}