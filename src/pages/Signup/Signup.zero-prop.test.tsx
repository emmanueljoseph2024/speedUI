/**
 * Zero-prop gate for <Signup />.
 *
 * Enforces the product promise — same 9 checks as Login's gate.
 */

import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Signup } from "./Signup";

describe("Signup · zero-prop gate", () => {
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
    expect(() => render(<Signup />)).not.toThrow();
  });

  it("renders a complete page — heading, five controls, submit", () => {
    render(<Signup />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /full name/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /email/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /create account/i })).toBeInTheDocument();
  });

  it("every form control has an accessible name", () => {
    render(<Signup />);
    expect(screen.getByRole("textbox", { name: /full name/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /email/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("form has an accessible name (landmark)", () => {
    render(<Signup />);
    expect(screen.getByRole("form", { name: /sign up/i })).toBeInTheDocument();
  });

  it("links render as anchors (no router required)", () => {
    render(<Signup />);
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(1);
    for (const link of links) {
      expect(link.tagName).toBe("A");
    }
  });

  it("is interactive — submit with empty fields shows errors", async () => {
    render(<Signup />);
    await userEvent.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() => {
      expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(3);
    });
  });

  it("is interactive — demo mode completes successfully", async () => {
    render(<Signup />);
    await userEvent.type(
      screen.getByRole("textbox", { name: /full name/i }),
      "Jane Doe",
    );
    await userEvent.type(
      screen.getByRole("textbox", { name: /email/i }),
      "jane@example.com",
    );
    await userEvent.type(screen.getByLabelText(/^password$/i), "password123");
    await userEvent.type(screen.getByLabelText(/confirm password/i), "password123");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/account created/i)).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });

  it("keyboard-operable — tab order reaches the submit button", async () => {
    render(<Signup />);
    const user = userEvent.setup();
    const submit = screen.getByRole("button", { name: /create account/i });
    for (let i = 0; i < 8; i++) {
      await user.tab();
      if (document.activeElement === submit) break;
    }
    expect(document.activeElement).toBe(submit);
  });

  it("no React warnings on mount", () => {
    render(<Signup />);
  });
});