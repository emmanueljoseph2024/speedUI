import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders initials derived from alt", () => {
    render(<Avatar alt="Jane Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders fallback when provided", () => {
    render(<Avatar fallback="XY" />);
    expect(screen.getByText("XY")).toBeInTheDocument();
  });

  it("renders image when src provided", () => {
    render(<Avatar src="/avatar.jpg" alt="User" />);
    const img = screen.getByRole("img", { name: "User" });
    expect(img).toBeInTheDocument();
  });

  it("falls back to initials when image fails to load", () => {
    render(<Avatar src="/broken.jpg" alt="Jane Doe" />);
    const img = screen.getByRole("img");
    fireEvent.error(img);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("shows status dot when status provided", () => {
    render(<Avatar alt="Jane" status="online" />);
    expect(screen.getByLabelText(/status: online/i)).toBeInTheDocument();
  });

  it("derives single initial from single-word name", () => {
    render(<Avatar alt="Madonna" />);
    expect(screen.getByText("M")).toBeInTheDocument();
  });

  it("shows question mark for no alt and no fallback", () => {
    render(<Avatar />);
    expect(screen.getByText("?")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    const { container } = render(<Avatar alt="Jane" className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});