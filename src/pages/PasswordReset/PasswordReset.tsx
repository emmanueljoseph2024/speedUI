/**
 * PasswordReset — two-step auth page.
 *
 * Step 1 (request):  user enters email → onRequestReset → success → advance
 * Step 2 (confirm):  user sets new password → onResetPassword → success
 *
 * With no props: both steps run in demo mode (simulated delays + success).
 * The `useState<Step>` toggles between the steps — no new primitive needed.
 */

import { useId, useState, type ReactNode } from "react";
import { AuthCard } from "../../sections/AuthCard";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Alert } from "../../components/Alert";
import { Link } from "../../components/Link";
import { useForm } from "../../primitives/useForm";
import { cn } from "../../core/utils/cn";
import {
  PASSWORD_RESET_DEFAULTS,
  type PasswordResetRequest,
  type PasswordResetConfirm,
} from "./PasswordReset.defaults";
import type { PasswordResetProps } from "./PasswordReset.types";

type Step = "request" | "confirm";

function validateEmail(
  values: PasswordResetRequest,
): Partial<Record<keyof PasswordResetRequest, string>> {
  const errors: Partial<Record<keyof PasswordResetRequest, string>> = {};
  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }
  return errors;
}

function validateNewPassword(
  values: PasswordResetConfirm,
): Partial<Record<keyof PasswordResetConfirm, string>> {
  const errors: Partial<Record<keyof PasswordResetConfirm, string>> = {};
  if (!values.newPassword) {
    errors.newPassword = "Password is required";
  } else if (values.newPassword.length < 8) {
    errors.newPassword = "Password must be at least 8 characters";
  }
  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export function PasswordReset({
  theme,
  logo,
  onRequestReset,
  onResetPassword,
  onSuccess,
  onError,
  signinHref = PASSWORD_RESET_DEFAULTS.backToSignInHref,
  signinDoneHref = "#",
  hideSigninPrompt = false,
  renderLink,
  className,
}: PasswordResetProps): ReactNode {
  const [step, setStep] = useState<Step>("request");

  // Step 1 — request form
  const requestForm = useForm<PasswordResetRequest>({
    initialValues: { email: "" },
    validate: validateEmail,
    onSubmit: onRequestReset as
      | ((values: PasswordResetRequest) => void | Promise<void>)
      | undefined,
  });

  // Step 2 — confirm form
  const confirmForm = useForm<PasswordResetConfirm>({
    initialValues: { newPassword: "", confirmPassword: "" },
    validate: validateNewPassword,
    onSubmit: onResetPassword as
      | ((values: PasswordResetConfirm) => void | Promise<void>)
      | undefined,
    onSuccess: () => {
      onSuccess?.();
    },
    onError,
  });

  // ── Step 1: request ──────────────────────────────────────────
  if (step === "request") {
    // Success state — after the reset link "sent"
    if (requestForm.isSuccess) {
      return (
        <AuthCard
          theme={theme}
          title={PASSWORD_RESET_DEFAULTS.sentTitle}
          subtitle={PASSWORD_RESET_DEFAULTS.sentMessage}
          logo={logo}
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
            <Button
              type="button"
              fullWidth
              onClick={() => setStep("confirm")}
              className="speedui-animate-fade-in"
            >
              {PASSWORD_RESET_DEFAULTS.continueLabel}
            </Button>
          </div>
        </AuthCard>
      );
    }

    return (
      <AuthCard
        title={PASSWORD_RESET_DEFAULTS.title}
        subtitle={PASSWORD_RESET_DEFAULTS.subtitle}
        logo={logo}
        theme={theme}
        className={className}
        footer={
          !hideSigninPrompt && (
            <span>
              {PASSWORD_RESET_DEFAULTS.backToSignInPrompt}{" "}
              <Link href={signinHref} renderLink={renderLink}>
                {PASSWORD_RESET_DEFAULTS.backToSignInLabel}
              </Link>
            </span>
          )
        }
      >
        <form
          onSubmit={requestForm.handleSubmit}
          noValidate
          className="space-y-5"
          aria-label="Request password reset"
        >
          {requestForm.isError && (
            <Alert variant="danger" title="Request failed">
              Something went wrong. Please try again.
            </Alert>
          )}
          <EmailField form={requestForm} />
          <Button
            type="submit"
            fullWidth
            loading={requestForm.isSubmitting}
            className="mt-2"
          >
            {requestForm.isSubmitting
              ? PASSWORD_RESET_DEFAULTS.requestSubmittingLabel
              : PASSWORD_RESET_DEFAULTS.requestSubmitLabel}
          </Button>
        </form>
      </AuthCard>
    );
  }

  // ── Step 2: confirm ──────────────────────────────────────────
  if (confirmForm.isSuccess) {
    return (
      <AuthCard
        theme={theme}
        title={PASSWORD_RESET_DEFAULTS.doneTitle}
        subtitle={PASSWORD_RESET_DEFAULTS.doneMessage}
        logo={logo}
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
          <Link
            href={signinDoneHref}
            renderLink={renderLink}
            underline={false}
            className="speedui-animate-fade-in text-sm"
          >
            {PASSWORD_RESET_DEFAULTS.doneBackLabel}
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title={PASSWORD_RESET_DEFAULTS.confirmTitle}
      subtitle={PASSWORD_RESET_DEFAULTS.confirmSubtitle}
      logo={logo}
      theme={theme}
      className={className}
    >
      <form
        onSubmit={confirmForm.handleSubmit}
        noValidate
        className="space-y-5"
        aria-label="Set new password"
      >
        {confirmForm.isError && (
          <Alert variant="danger" title="Reset failed">
            Something went wrong. Please try again.
          </Alert>
        )}
        <NewPasswordFields form={confirmForm} />
        <Button
          type="submit"
          fullWidth
          loading={confirmForm.isSubmitting}
          className="mt-2"
        >
          {confirmForm.isSubmitting
            ? PASSWORD_RESET_DEFAULTS.confirmSubmittingLabel
            : PASSWORD_RESET_DEFAULTS.confirmSubmitLabel}
        </Button>
      </form>
    </AuthCard>
  );
}

/** Email field for step 1 — separated so the component function stays readable. */
function EmailField({
  form,
}: {
  form: ReturnType<typeof useForm<PasswordResetRequest>>;
}) {
  const emailId = useId();
  const emailErrorId = `${emailId}-error`;
  const emailError = form.touched.email ? form.errors.email : undefined;

  return (
    <div className={cn("space-y-1", emailError && "speedui-animate-shake")}>
      <label htmlFor={emailId} className="block text-sm font-medium text-fg">
        {PASSWORD_RESET_DEFAULTS.emailLabel}
      </label>
      <Input
        id={emailId}
        type="email"
        autoComplete="email"
        placeholder={PASSWORD_RESET_DEFAULTS.emailPlaceholder}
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
  );
}

/** Two password fields for step 2 — separated for the same reason. */
function NewPasswordFields({
  form,
}: {
  form: ReturnType<typeof useForm<PasswordResetConfirm>>;
}) {
  const newPasswordId = useId();
  const newPasswordErrorId = `${newPasswordId}-error`;
  const confirmPasswordId = useId();
  const confirmPasswordErrorId = `${confirmPasswordId}-error`;

  const newPasswordError = form.touched.newPassword
    ? form.errors.newPassword
    : undefined;
  const confirmPasswordError = form.touched.confirmPassword
    ? form.errors.confirmPassword
    : undefined;

  return (
    <>
      <div className={cn("space-y-1", newPasswordError && "speedui-animate-shake")}>
        <label
          htmlFor={newPasswordId}
          className="block text-sm font-medium text-fg"
        >
          {PASSWORD_RESET_DEFAULTS.newPasswordLabel}
        </label>
        <Input
          id={newPasswordId}
          type="password"
          autoComplete="new-password"
          placeholder={PASSWORD_RESET_DEFAULTS.newPasswordPlaceholder}
          value={form.values.newPassword}
          onChange={(e) => form.setValue("newPassword", e.target.value)}
          onBlur={() => form.setFieldTouched("newPassword")}
          invalid={Boolean(newPasswordError)}
          aria-describedby={newPasswordError ? newPasswordErrorId : undefined}
          disabled={form.isSubmitting}
        />
        {newPasswordError && (
          <p
            id={newPasswordErrorId}
            className="text-xs text-danger speedui-animate-fade-in"
            role="alert"
          >
            {newPasswordError}
          </p>
        )}
      </div>

      <div
        className={cn("space-y-1", confirmPasswordError && "speedui-animate-shake")}
      >
        <label
          htmlFor={confirmPasswordId}
          className="block text-sm font-medium text-fg"
        >
          {PASSWORD_RESET_DEFAULTS.confirmPasswordLabel}
        </label>
        <Input
          id={confirmPasswordId}
          type="password"
          autoComplete="new-password"
          placeholder={PASSWORD_RESET_DEFAULTS.confirmPasswordPlaceholder}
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
    </>
  );
}