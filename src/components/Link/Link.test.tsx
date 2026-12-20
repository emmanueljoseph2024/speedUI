import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { Link } from "./Link";

describe("Link", () => {
  it("renders a plain anchor by default", () => {
    render(<Link href="/signup">Sign up</Link>);
    const link = screen.getByRole("link", { name: "Sign up" });
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("is underlined by default", () => {
    render(<Link href="/x">x</Link>);
    expect(screen.getByRole("link")).toHaveClass("underline");
  });

  it("removes underline when underline=false", () => {
    render(<Link href="/x" underline={false}>x</Link>);
    expect(screen.getByRole("link")).not.toHaveClass("underline");
  });

  it("uses renderLink when provided (e.g. React Router)", async () => {
    const customLink = vi.fn(
      ({
        href,
        children,
        className,
      }: {
        href?: string;
        children?: ReactNode;
        className?: string;
      }) => (
        <a href={href} className={className} data-custom="true">
          {children}
        </a>
      ),
    );
    render(
      <Link href="/signup" renderLink={customLink}>
        Sign up
      </Link>,
    );
    expect(customLink).toHaveBeenCalledOnce();
    const link = screen.getByRole("link", { name: "Sign up" });
    expect(link).toHaveAttribute("data-custom", "true");
  });

  it("passes onClick through", async () => {
    const onClick = vi.fn();
    render(<Link href="/x" onClick={onClick}>x</Link>);
    await userEvent.click(screen.getByRole("link"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("merges custom className", () => {
    render(<Link href="/x" className="custom-class">x</Link>);
    expect(screen.getByRole("link")).toHaveClass("custom-class");
  });
});