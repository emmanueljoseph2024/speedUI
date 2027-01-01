/**
 * Zero-prop gate for <Dashboard />.
 *
 * Enforces the product promise — same pattern as Login/Signup/PasswordReset.
 */

import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Dashboard } from "./Dashboard";

describe("Dashboard · zero-prop gate", () => {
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

  it("renders without throwing (no provider, no router, no config)", () => {
    expect(() => render(<Dashboard />)).not.toThrow();
  });

  it("renders a complete dashboard — heading, nav, stats, activity", () => {
    render(<Dashboard />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /dashboard navigation/i })).toBeInTheDocument();
    // Stats section present
    expect(screen.getByRole("region", { name: /overview/i })).toBeInTheDocument();
    // Activity section present
    expect(screen.getByRole("region", { name: /recent activity/i })).toBeInTheDocument();
  });

  it("renders all default nav items", () => {
    render(<Dashboard />);
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(screen.getByText("Analytics")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("renders all default stat cards", () => {
    render(<Dashboard />);
    expect(screen.getByText("Total users")).toBeInTheDocument();
    expect(screen.getByText("12,480")).toBeInTheDocument();
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("$48,290")).toBeInTheDocument();
    expect(screen.getByText("Orders")).toBeInTheDocument();
    expect(screen.getByText("Growth")).toBeInTheDocument();
  });

  it("renders all default activity items", () => {
    render(<Dashboard />);
    expect(screen.getByText("Jane Doe created a new project")).toBeInTheDocument();
    expect(screen.getByText("Payment received from Acme Corp")).toBeInTheDocument();
  });

  it("user avatar has an accessible label", () => {
    render(<Dashboard />);
    expect(screen.getByLabelText(/logged in as/i)).toBeInTheDocument();
  });

  it("no React warnings on mount", () => {
    render(<Dashboard />);
  });

  it("renders nothing that requires a router (nav items are buttons by default)", () => {
    render(<Dashboard />);
    // Default nav items have no href → rendered as buttons, not links
    const navButtons = screen.getAllByRole("button");
    expect(navButtons.length).toBeGreaterThanOrEqual(4);
  });
});