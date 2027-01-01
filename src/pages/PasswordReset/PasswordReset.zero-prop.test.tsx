/**
 * Zero-prop gate for <PasswordReset />.
 *
 * Enforces the product promise — same pattern as Login/Signup.
 */

import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PasswordReset } from "./PasswordReset";

describe("PasswordReset · zero-prop gate", () => {
  let consoleError: ReturnType<typeof vi.spyOn>;
  let consoleWarn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    expect(consoleError).not.toHaveBeenCalled();
    expect(consoleWarn).not.toHaveBeenCalled();
    consoleError.mockRestore();
    consoleWarn.mockRestore();
  });

  it("renders without throwing", () => {
    expect(() => render(<PasswordReset />)).not.toThrow();
  });

  it("renders a complete step-1 page — heading, email field, submit button", () => {
    render(<PasswordReset />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /email/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /send reset link/i }),
    ).toBeInTheDocument();
  });

  it("every form control has an accessible name", () => {
    render(<PasswordReset />);
    expect(screen.getByRole("textbox", { name: /email/i })).toBeInTheDocument();
  });

  it("form has an accessible name (landmark)", () => {
    render(<PasswordReset />);
    expect(
      screen.getByRole("form", { name: /request password reset/i }),
    ).toBeInTheDocument();
  });

  it("links render as anchors (no router required)", () => {
    render(<PasswordReset />);
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(1);
    for (const link of links) {
      expect(link.tagName).toBe("A");
    }
  });

  it("step 1 is interactive — submit with empty email shows error", async () => {
    render(<PasswordReset />);
    await userEvent.click(
      screen.getByRole("button", { name: /send reset link/i }),
    );
    await waitFor(() => {
      expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(1);
    });
  });

  it("demo mode: step 1 completes, step 2 available, step 2 completes", async () => {
    render(<PasswordReset />);
    // Step 1
    await userEvent.type(
      screen.getByRole("textbox", { name: /email/i }),
      "user@example.com",
    );
    await userEvent.click(
      screen.getByRole("button", { name: /send reset link/i }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(/check your email/i)).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
    // Continue to step 2
    await userEvent.click(
      screen.getByRole("button", { name: /continue/i }),
    );
    // Step 2 — exact match avoids the /new password/i regex hitting "Confirm new password"
    await userEvent.type(screen.getByLabelText(/^new password$/i), "password123");
    await userEvent.type(screen.getByLabelText(/confirm new password/i), "password123");
    await userEvent.click(
      screen.getByRole("button", { name: /reset password/i }),
    );
    await waitFor(
      () => {
        expect(screen.getByText(/password reset\./i)).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });

  it("keyboard-operable — tab order reaches the submit button (step 1)", async () => {
    render(<PasswordReset />);
    const user = userEvent.setup();
    const submit = screen.getByRole("button", { name: /send reset link/i });
    for (let i = 0; i < 5; i++) {
      await user.tab();
      if (document.activeElement === submit) break;
    }
    expect(document.activeElement).toBe(submit);
  });

  it("no React warnings on mount", () => {
    render(<PasswordReset />);
  });
});