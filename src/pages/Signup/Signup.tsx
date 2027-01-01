/**
 * Signup — the second reference page.
 *
 * Follows the exact Login template:
 *   AuthCard (section) → Input, Button, Checkbox, Alert, Link, Spinner (components)
 *   useForm (primitive) — owns validation + submit lifecycle
 *
 * With no props:
 *   - renders a complete signup form (name, email, password, confirm password, terms)
 *   - validates all fields client-side
 *   - simulates a network round-trip on submit (~800 ms) — demo mode
 *   - shows the success state with a pop + checkmark draw
 *
 * With onSubmit:
 *   - replaces the simulation with the consumer's handler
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
import { SIGNUP_DEFAULTS, type SignupCredentials } from "./Signup.defaults";
import type { SignupProps } from "./Signup.types";

/** Validate all signup fields. Returns field-level messages. */
function validateSignup(
  values: SignupCredentials,
): Partial<Record<keyof SignupCredentials, string>> {
  const errors: Partial<Record<keyof SignupCredentials, string>> = {};

  if (!values.name) {
    errors.name = "Name is required";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the terms to continue";
  }

  return errors;
}

export function Signup({
  title = SIGNUP_DEFAULTS.title,
  subtitle = SIGNUP_DEFAULTS.subtitle,
  logo,
  theme,
  onSubmit,
  onSuccess,
  onError,
  signinHref = SIGNUP_DEFAULTS.signinHref,
  hideSigninPrompt = false,
  renderLink,
  children,
  footer,
  actions,
  className,
}: SignupProps): ReactNode {
  const form = useForm<SignupCredentials>({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validate: validateSignup,
    onSubmit: onSubmit as
      | ((values: SignupCredentials) => void | Promise<void>)
      | undefined,
    onSuccess,
    onError,
  });

  // Stable ids for label/error association.
  const nameId = useId();
  const nameErrorId = `${nameId}-error`;
  const emailId = useId();
  const emailErrorId = `${emailId}-error`;
  const passwordId = useId();
  const passwordErrorId = `${passwordId}-error`;
  const confirmPasswordId = useId();
  const confirmPasswordErrorId = `${confirmPasswordId}-error`;
  const termsId = useId();
  const termsErrorId = `${termsId}-error`;

  const nameError = form.touched.name ? form.errors.name : undefined;
  const emailError = form.touched.email ? form.errors.email : undefined;
  const passwordError = form.touched.password
    ? form.errors.password
    : undefined;
  const confirmPasswordError = form.touched.confirmPassword
    ? form.errors.confirmPassword
    : undefined;
  const termsError = form.touched.terms ? form.errors.terms : undefined;

  // ── Success state ────────────────────────────────────────────
  if (form.isSuccess) {
    return (
      <AuthCard
        theme={theme}
        title={SIGNUP_DEFAULTS.successTitle}
        subtitle={SIGNUP_DEFAULTS.successMessage}
        className={className}
      >
        <div className="flex flex-col items-center gap-4">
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

  // ── Form state ───────────────────────────────────────────────
  return (
    <AuthCard
      title={title}
      subtitle={subtitle}
      logo={logo}
      theme={theme}
      className={className}
      footer={
        footer ??
        (!hideSigninPrompt && (
          <span>
            {SIGNUP_DEFAULTS.signinPrompt}{" "}
            <Link href={signinHref} renderLink={renderLink}>
              {SIGNUP_DEFAULTS.signinLabel}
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
        aria-label="Sign up"
      >
        {form.isError && (
          <Alert variant="danger" title="Sign up failed">
            Something went wrong. Please try again.
          </Alert>
        )}

        {/* Name */}
        <div
          className={cn(
            "space-y-1",
            nameError && "speedui-animate-shake",
          )}
        >
          <label
            htmlFor={nameId}
            className="block text-sm font-medium text-fg"
          >
            {SIGNUP_DEFAULTS.nameLabel}
          </label>
          <Input
            id={nameId}
            type="text"
            autoComplete="name"
            placeholder={SIGNUP_DEFAULTS.namePlaceholder}
            value={form.values.name}
            onChange={(e) => form.setValue("name", e.target.value)}
            onBlur={() => form.setFieldTouched("name")}
            invalid={Boolean(nameError)}
            aria-describedby={nameError ? nameErrorId : undefined}
            disabled={form.isSubmitting}
          />
          {nameError && (
            <p
              id={nameErrorId}
              className="text-xs text-danger speedui-animate-fade-in"
              role="alert"
            >
              {nameError}
            </p>
          )}
        </div>

        {/* Email */}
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
            {SIGNUP_DEFAULTS.emailLabel}
          </label>
          <Input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder={SIGNUP_DEFAULTS.emailPlaceholder}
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

        {/* Password */}
        <div
          className={cn(
            "space-y-1",
            passwordError && "speedui-animate-shake",
          )}
        >
          <label
            htmlFor={passwordId}
            className="block text-sm font-medium text-fg"
          >
            {SIGNUP_DEFAULTS.passwordLabel}
          </label>
          <Input
            id={passwordId}
            type="password"
            autoComplete="new-password"
            placeholder={SIGNUP_DEFAULTS.passwordPlaceholder}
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

        {/* Confirm password */}
        <div
          className={cn(
            "space-y-1",
            confirmPasswordError && "speedui-animate-shake",
          )}
        >
          <label
            htmlFor={confirmPasswordId}
            className="block text-sm font-medium text-fg"
          >
            {SIGNUP_DEFAULTS.confirmPasswordLabel}
          </label>
          <Input
            id={confirmPasswordId}
            type="password"
            autoComplete="new-password"
            placeholder={SIGNUP_DEFAULTS.confirmPasswordPlaceholder}
            value={form.values.confirmPassword}
            onChange={(e) => form.setValue("confirmPassword", e.target.value)}
            onBlur={() => form.setFieldTouched("confirmPassword")}
            invalid={Boolean(confirmPasswordError)}
            aria-describedby={
              confirmPasswordError ? confirmPasswordErrorId : undefined
            }
            disabled={form.isSubmitting}
          />
          {confirmPasswordError && (
            <p
              id={confirmPasswordErrorId}
              className="text-xs text-danger speedui-animate-fade-in"
              role="alert"
            >
              {confirmPasswordError}
            </p>
          )}
        </div>

        {/* Terms checkbox */}
        <div className={cn("space-y-1", termsError && "speedui-animate-shake")}>
          <Checkbox
            id={termsId}
            label={SIGNUP_DEFAULTS.termsLabel}
            checked={form.values.terms}
            onChange={(e) => form.setValue("terms", e.target.checked)}
            onBlur={() => form.setFieldTouched("terms")}
            disabled={form.isSubmitting}
            aria-describedby={termsError ? termsErrorId : undefined}
            aria-invalid={termsError ? true : undefined}
          />
          {termsError && (
            <p
              id={termsErrorId}
              className="text-xs text-danger speedui-animate-fade-in"
              role="alert"
            >
              {termsError}
            </p>
          )}
        </div>

        {children && <div className="space-y-3">{children as ReactNode}</div>}

        <Button
          type="submit"
          fullWidth
          loading={form.isSubmitting}
          className={cn("mt-2")}
        >
          {form.isSubmitting
            ? SIGNUP_DEFAULTS.submittingLabel
            : SIGNUP_DEFAULTS.submitLabel}
        </Button>
      </form>
    </AuthCard>
  );
}