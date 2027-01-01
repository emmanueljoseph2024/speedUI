/**
 * Default text and behavior for Signup.
 *
 * Every string the zero-prop <Signup /> renders lives here — auditable
 * in one place (Law 2: Real defaults).
 */

export const SIGNUP_DEFAULTS = {
  title: "Create an account",
  subtitle: "Start building with SpeedUI today",
  nameLabel: "Full name",
  namePlaceholder: "Jane Doe",
  emailLabel: "Email",
  emailPlaceholder: "you@example.com",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••",
  confirmPasswordLabel: "Confirm password",
  confirmPasswordPlaceholder: "••••••••",
  termsLabel: "I agree to the Terms of Service and Privacy Policy",
  submitLabel: "Create account",
  submittingLabel: "Creating account…",
  signinPrompt: "Already have an account?",
  signinLabel: "Sign in",
  signinHref: "#",
  successTitle: "Account created.",
  successMessage: "This is a demo — nothing was sent.",
} as const;

/** The fields a Signup submission produces. */
export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}