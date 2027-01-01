import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("renders default variant", () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByText("Default");
    expect(badge.className).toContain("bg-primary-soft");
  });

  it("renders success variant", () => {
    render(<Badge variant="success">Active</Badge>);
    expect(screen.getByText("Active").className).toContain("bg-success-soft");
  });

  it("renders danger variant", () => {
    render(<Badge variant="danger">Error</Badge>);
    expect(screen.getByText("Error").className).toContain("bg-danger-soft");
  });

  it("renders dot when dot=true", () => {
    const { container } = render(<Badge dot>Status</Badge>);
    // The dot is an aria-hidden span
    const hiddenSpans = container.querySelectorAll("span[aria-hidden='true']");
    expect(hiddenSpans.length).toBeGreaterThanOrEqual(1);
  });

  it("merges custom className", () => {
    render(<Badge className="custom-class">Test</Badge>);
    expect(screen.getByText("Test")).toHaveClass("custom-class");
  });

  it("applies size classes", () => {
    const { rerender } = render(<Badge size="sm">Small</Badge>);
    expect(screen.getByText("Small").className).toContain("text-[10px]");
    rerender(<Badge size="md">Small</Badge>);
    expect(screen.getByText("Small").className).toContain("text-xs");
  });
});