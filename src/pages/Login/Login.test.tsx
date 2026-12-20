import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Login } from "./Login";
import { LOGIN_DEFAULTS } from "./Login.defaults";

describe("Login", () => {
  it("renders a complete login page with zero props", () => {
    render(<Login />);
    // Title + subtitle
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      LOGIN_DEFAULTS.title,
    );
    expect(screen.getByText(LOGIN_DEFAULTS.subtitle)).toBeInTheDocument();
    // Both fields, with labels and correct autocomplete
    const email = screen.getByLabelText(LOGIN_DEFAULTS.emailLabel);
    expect(email).toHaveAttribute("type", "email");
    expect(email).toHaveAttribute("autocomplete", "email");
    const password = screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel);
    expect(password).toHaveAttribute("type", "password");
    expect(password).toHaveAttribute("autocomplete", "current-password");
    // Submit button
    expect(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    ).toBeInTheDocument();
    // Remember me + forgot password + signup link
    expect(screen.getByLabelText(LOGIN_DEFAULTS.rememberMeLabel)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: LOGIN_DEFAULTS.forgotPasswordLabel })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: LOGIN_DEFAULTS.signupLabel })).toBeInTheDocument();
  });

  it("validates empty form on submit and does not call onSubmit", async () => {
    const onSubmit = vi.fn();
    render(<Login onSubmit={onSubmit} />);
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Password is required")).toBeInTheDocument();
  });

  it("validates email format and password length", async () => {
    render(<Login />);
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.emailLabel),
      "not-an-email",
    );
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel),
      "abc",
    );
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 6 characters"),
    ).toBeInTheDocument();
  });

  it("calls onSubmit with credentials when valid", async () => {
    const onSubmit = vi.fn();
    render(<Login onSubmit={onSubmit} />);
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel),
      "secret123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        email: "user@example.com",
        password: "secret123",
        rememberMe: false,
      });
    });
  });

  it("demo mode: shows success state after submission", async () => {
    render(<Login />);
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel),
      "secret123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    // Success state replaces the form
    await waitFor(
      () => {
        expect(screen.getByText(LOGIN_DEFAULTS.successTitle)).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it("shows error alert when onSubmit rejects", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("nope"));
    render(<Login onSubmit={onSubmit} />);
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel),
      "secret123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    await waitFor(() => {
      expect(screen.getByText("Sign in failed")).toBeInTheDocument();
    });
  });

  it("calls onSuccess after demo completes", async () => {
    const onSuccess = vi.fn();
    render(<Login onSuccess={onSuccess} />);
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.emailLabel),
      "user@example.com",
    );
    await userEvent.type(
      screen.getByLabelText(LOGIN_DEFAULTS.passwordLabel),
      "secret123",
    );
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    await waitFor(() => expect(onSuccess).toHaveBeenCalled(), { timeout: 2000 });
  });

  it("hides remember-me when hideRememberMe is true", () => {
    render(<Login hideRememberMe />);
    expect(
      screen.queryByLabelText(LOGIN_DEFAULTS.rememberMeLabel),
    ).not.toBeInTheDocument();
  });

  it("hides forgot-password when hideForgotPassword is true", () => {
    render(<Login hideForgotPassword />);
    expect(
      screen.queryByRole("link", { name: LOGIN_DEFAULTS.forgotPasswordLabel }),
    ).not.toBeInTheDocument();
  });

  it("hides signup prompt when hideSignupPrompt is true", () => {
    render(<Login hideSignupPrompt />);
    expect(
      screen.queryByRole("link", { name: LOGIN_DEFAULTS.signupLabel }),
    ).not.toBeInTheDocument();
  });

  it("respects custom title/subtitle", () => {
    render(<Login title="Hello" subtitle="World" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hello");
    expect(screen.getByText("World")).toBeInTheDocument();
  });

  it("renders children injected into the form", () => {
    render(
      <Login>
        <button type="button">Continue with Google</button>
      </Login>,
    );
    expect(
      screen.getByRole("button", { name: /continue with google/i }),
    ).toBeInTheDocument();
  });

  it("accessibility: form has a name; errors are alerts; fields labeled", async () => {
    render(<Login />);
    expect(screen.getByRole("form", { name: "Sign in" })).toBeInTheDocument();
    // trigger validation
    await userEvent.click(
      screen.getByRole("button", { name: LOGIN_DEFAULTS.submitLabel }),
    );
    // Both error messages are alerts
    const alerts = screen.getAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(2);
  });

  it("forwards renderLink to internal links", () => {
    const renderLink = vi.fn((props) => <a {...props} data-custom="true" />);
    render(<Login renderLink={renderLink} />);
    expect(renderLink).toHaveBeenCalled();
  });
});