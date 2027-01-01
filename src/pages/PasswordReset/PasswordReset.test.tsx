import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PasswordReset } from "./PasswordReset";
import { PASSWORD_RESET_DEFAULTS } from "./PasswordReset.defaults";

describe("PasswordReset", () => {
  it("renders step 1 (email request) with zero props", () => {
    render(<PasswordReset />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      PASSWORD_RESET_DEFAULTS.title,
    );
    expect(screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    ).toBeInTheDocument();
  });

  it("validates empty email on step 1 submit", async () => {
    const onRequestReset = vi.fn();
    render(<PasswordReset onRequestReset={onRequestReset} />);
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    expect(onRequestReset).not.toHaveBeenCalled();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });

  it("calls onRequestReset when step 1 is valid", async () => {
    const onRequestReset = vi.fn();
    render(<PasswordReset onRequestReset={onRequestReset} />);
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(() => {
      expect(onRequestReset).toHaveBeenCalledWith({ email: "user@example.com" });
    });
  });

  it("demo mode: step 1 completes and shows success + continue button", async () => {
    render(<PasswordReset />);
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(
          screen.getByText(PASSWORD_RESET_DEFAULTS.sentTitle),
        ).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    expect(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.continueLabel }),
    ).toBeInTheDocument();
  });

  it("step 1 success → click continue → step 2 form appears", async () => {
    render(<PasswordReset />);
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(PASSWORD_RESET_DEFAULTS.sentTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.continueLabel }),
    );
    expect(
      screen.getByRole("heading", { level: 1 }),
    ).toHaveTextContent(PASSWORD_RESET_DEFAULTS.confirmTitle);
    expect(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.newPasswordLabel),
    ).toBeInTheDocument();
  });

  it("step 2 validates password length and match", async () => {
    const onResetPassword = vi.fn();
    render(<PasswordReset onResetPassword={onResetPassword} />);
    // Advance to step 2 via demo
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(PASSWORD_RESET_DEFAULTS.sentTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.continueLabel }),
    );
    // Fill invalid values
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.newPasswordLabel),
      "short",
    );
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.confirmPasswordLabel),
      "different",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.confirmSubmitLabel }),
    );
    expect(onResetPassword).not.toHaveBeenCalled();
    expect(
      screen.getByText("Password must be at least 8 characters"),
    ).toBeInTheDocument();
    expect(screen.getByText("Passwords do not match")).toBeInTheDocument();
  });

  it("step 2 calls onResetPassword when valid", async () => {
    const onResetPassword = vi.fn();
    render(<PasswordReset onResetPassword={onResetPassword} />);
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(PASSWORD_RESET_DEFAULTS.sentTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.continueLabel }),
    );
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.newPasswordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.confirmSubmitLabel }),
    );
    await waitFor(() => {
      expect(onResetPassword).toHaveBeenCalledWith({
        newPassword: "password123",
        confirmPassword: "password123",
      });
    });
  });

  it("step 2 demo mode: completes successfully", async () => {
    render(<PasswordReset />);
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.requestSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(PASSWORD_RESET_DEFAULTS.sentTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.continueLabel }),
    );
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.newPasswordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(PASSWORD_RESET_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: PASSWORD_RESET_DEFAULTS.confirmSubmitLabel }),
    );
    await waitFor(
      () => {
        expect(
          screen.getByText(PASSWORD_RESET_DEFAULTS.doneTitle),
        ).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });
});