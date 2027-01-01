import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Signup } from "./Signup";
import { SIGNUP_DEFAULTS } from "./Signup.defaults";

describe("Signup", () => {
  it("renders a complete signup page with zero props", () => {
    render(<Signup />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      SIGNUP_DEFAULTS.title,
    );
    expect(screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(SIGNUP_DEFAULTS.termsLabel)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    ).toBeInTheDocument();
  });

  it("shows validation errors on empty submit", async () => {
    const onSubmit = vi.fn();
    render(<Signup onSubmit={onSubmit} />);
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Password is required")).toBeInTheDocument();
  });

  it("shows error when passwords do not match", async () => {
    render(<Signup />);
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel),
      "jane@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel),
      "different",
    );
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    expect(screen.getByText("Passwords do not match")).toBeInTheDocument();
  });

  it("requires accepting terms", async () => {
    render(<Signup />);
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel),
      "jane@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    expect(
      screen.getByText("You must accept the terms to continue"),
    ).toBeInTheDocument();
  });

  it("calls onSubmit with full credentials when valid", async () => {
    const onSubmit = vi.fn();
    render(<Signup onSubmit={onSubmit} />);
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel),
      "jane@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(screen.getByLabelText(SIGNUP_DEFAULTS.termsLabel));
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Jane Doe",
        email: "jane@example.com",
        password: "password123",
        confirmPassword: "password123",
        terms: true,
      });
    });
  });

  it("demo mode: shows success state after submission", async () => {
    render(<Signup />);
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel),
      "jane@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(screen.getByLabelText(SIGNUP_DEFAULTS.termsLabel));
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(SIGNUP_DEFAULTS.successTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it("shows error alert when onSubmit rejects", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("boom"));
    render(<Signup onSubmit={onSubmit} />);
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.nameLabel),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.emailLabel),
      "jane@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.passwordLabel),
      "password123",
    );
    await userEvent.type(
      screen.getByLabelText(SIGNUP_DEFAULTS.confirmPasswordLabel),
      "password123",
    );
    await userEvent.click(screen.getByLabelText(SIGNUP_DEFAULTS.termsLabel));
    await userEvent.click(
      screen.getByRole("button", { name: SIGNUP_DEFAULTS.submitLabel }),
    );
    await waitFor(() => {
      expect(screen.getByText("Sign up failed")).toBeInTheDocument();
    });
  });
});