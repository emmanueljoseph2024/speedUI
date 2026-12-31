/**
 * Login — the reference page.
 *
 * With no props:
 *   - renders a complete login form
 *   - validates email + password client-side
 *   - simulates a network round-trip on submit (~800 ms)
 *   - shows a success state
 *
 * With onSubmit:
 *   - replaces the simulation with the consumer's handler
 *   - shows loading during, error on rejection, success on resolve
 *
 * Component vocabulary used:
 *   AuthCard (section) → Input, Button, Checkbox, Alert, Link, Spinner (components)
 *   useForm (primitive) — owns validation + submit lifecycle
 */

import { useId, type ReactNode } from "react";
import { AuthCard } from "../../sections/AuthCard";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Checkbox } from "../../components/Checkbox";
import { Alert } from "../../components/Alert";
import { Spinner } from "../../components/Spinner";
import { Link } from "../../components/Link";
import { useForm } from "../../primitives/useForm";
import { cn } from "../../core/utils/cn";
import { LOGIN_DEFAULTS, type LoginCredentials } from "./Login.defaults";
import type { LoginProps } from "./Login.types";

/** Validate email + password. Returns field-level messages. */
function validateCredentials(values: LoginCredentials): Partial<
  Record<keyof LoginCredentials, string>
> {
  const errors: Partial<Record<keyof LoginCredentials, string>> = {};
  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return errors;
}

export function Login({
  title = LOGIN_DEFAULTS.title,
  subtitle = LOGIN_DEFAULTS.subtitle,
  logo,
  theme,
  onSubmit,
  onSuccess,
  onError,
  forgotPasswordHref = LOGIN_DEFAULTS.forgotPasswordHref,
  signupHref = LOGIN_DEFAULTS.signupHref,
  hideRememberMe = false,
  hideForgotPassword = false,
  hideSignupPrompt = false,
  renderLink,
  children,
  footer,
  actions,
  className,
}: LoginProps): ReactNode {
  const form = useForm<LoginCredentials>({
    initialValues: { email: "", password: "", rememberMe: false },
    validate: validateCredentials,
    onSubmit: onSubmit as
      | ((values: LoginCredentials) => void | Promise<void>)
      | undefined,
    onSuccess,
    onError,
  });

  // Stable ids for label/error association.
  const emailId = useId();
  const emailErrorId = `${emailId}-error`;
  const passwordId = useId();
  const passwordErrorId = `${passwordId}-error`;

  const emailError = form.touched.email ? form.errors.email : undefined;
  const passwordError = form.touched.password
    ? form.errors.password
    : undefined;

  // ── Success state: replaces the form entirely ────────────────
  if (form.isSuccess) {
    return (
      <AuthCard
        theme={theme}
        title={LOGIN_DEFAULTS.successTitle}
        subtitle={LOGIN_DEFAULTS.successMessage}
        className={className}
      >
        <div className="flex flex-col items-center gap-4">
          {/*
           * The success icon — three animations compose:
           *   1. The circle pops in (scale 0.5 → 1.1 → 1) with spring easing.
           *   2. The checkmark draws itself (stroke-dashoffset 24 → 0).
           *   3. The "Redirecting" spinner fades in after.
           *
           * This is the "it worked!" moment — it should feel alive.
           */}
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-full",
              "bg-success-soft text-success",
              "speedui-animate-pop",
            )}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
            >
              <path
                d="M4 10l4 4 8-8"
                strokeDasharray={24}
                className="speedui-animate-check"
              />
            </svg>
          </div>
          <div className="speedui-animate-fade-in">
            <Spinner label="Redirecting" />
          </div>
        </div>
      </AuthCard>
    );
  }

  // ── Form state (default) ─────────────────────────────────────
  return (
    <AuthCard
      title={title}
      subtitle={subtitle}
      logo={logo}
      theme={theme}
      className={className}
      footer={
        footer ??
        (!hideSignupPrompt && (
          <span>
            {LOGIN_DEFAULTS.signupPrompt}{" "}
            <Link href={signupHref} renderLink={renderLink}>
              {LOGIN_DEFAULTS.signupLabel}
            </Link>
          </span>
        ))
      }
      actions={actions}
    >
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className="space-y-5"
        aria-label="Sign in"
      >
        {form.isError && (
          <Alert variant="danger" title="Sign in failed">
            Something went wrong. Please try again.
          </Alert>
        )}

        <div
          className={cn(
            "space-y-1",
            emailError && "speedui-animate-shake",
          )}
        >
          <label
            htmlFor={emailId}
            className="block text-sm font-medium text-fg"
          >
            {LOGIN_DEFAULTS.emailLabel}
          </label>
          <Input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder={LOGIN_DEFAULTS.emailPlaceholder}
            value={form.values.email}
            onChange={(e) => form.setValue("email", e.target.value)}
            onBlur={() => form.setFieldTouched("email")}
            invalid={Boolean(emailError)}
            aria-describedby={emailError ? emailErrorId : undefined}
            disabled={form.isSubmitting}
          />
          {emailError && (
            <p
              id={emailErrorId}
              className="text-xs text-danger speedui-animate-fade-in"
              role="alert"
            >
              {emailError}
            </p>
          )}
        </div>

        <div
          className={cn(
            "space-y-1",
            passwordError && "speedui-animate-shake",
          )}
        >
          <div className="flex items-center justify-between">
            <label
              htmlFor={passwordId}
              className="block text-sm font-medium text-fg"
            >
              {LOGIN_DEFAULTS.passwordLabel}
            </label>
            {!hideForgotPassword && (
              <Link
                href={forgotPasswordHref}
                renderLink={renderLink}
                underline={false}
                className="text-xs"
              >
                {LOGIN_DEFAULTS.forgotPasswordLabel}
              </Link>
            )}
          </div>
          <Input
            id={passwordId}
            type="password"
            autoComplete="current-password"
            placeholder={LOGIN_DEFAULTS.passwordPlaceholder}
            value={form.values.password}
            onChange={(e) => form.setValue("password", e.target.value)}
            onBlur={() => form.setFieldTouched("password")}
            invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? passwordErrorId : undefined}
            disabled={form.isSubmitting}
          />
          {passwordError && (
            <p
              id={passwordErrorId}
              className="text-xs text-danger speedui-animate-fade-in"
              role="alert"
            >
              {passwordError}
            </p>
          )}
        </div>

        {!hideRememberMe && (
          <Checkbox
            label={LOGIN_DEFAULTS.rememberMeLabel}
            checked={form.values.rememberMe}
            onChange={(e) => form.setValue("rememberMe", e.target.checked)}
            disabled={form.isSubmitting}
          />
        )}

        {children && <div className="space-y-3">{children as ReactNode}</div>}

        <Button
          type="submit"
          fullWidth
          loading={form.isSubmitting}
          className={cn("mt-2")}
        >
          {form.isSubmitting
            ? LOGIN_DEFAULTS.submittingLabel
            : LOGIN_DEFAULTS.submitLabel}
        </Button>
      </form>
    </AuthCard>
  );
}