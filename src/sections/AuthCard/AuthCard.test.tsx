import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuthCard } from "./AuthCard";

describe("AuthCard", () => {
  it("renders children inside the card", () => {
    render(
      <AuthCard>
        <form>
          <input aria-label="Email" />
        </form>
      </AuthCard>,
    );
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("renders title and subtitle", () => {
    render(
      <AuthCard title="Welcome back" subtitle="Sign in to continue">
        <div />
      </AuthCard>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Welcome back");
    expect(screen.getByText("Sign in to continue")).toBeInTheDocument();
  });

  it("respects titleLevel", () => {
    render(
      <AuthCard title="Welcome" titleLevel={2}>
        <div />
      </AuthCard>,
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Welcome");
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("renders logo as image when string is passed", () => {
    render(
      <AuthCard logo="/logo.png" title="Title">
        <div />
      </AuthCard>,
    );
    const img = document.querySelector('img[src="/logo.png"]');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("aria-hidden", "true");
  });

  it("renders logo as ReactNode when provided", () => {
    render(
      <AuthCard logo={<svg data-testid="custom-logo" />}>
        <div />
      </AuthCard>,
    );
    expect(screen.getByTestId("custom-logo")).toBeInTheDocument();
  });

  it("renders custom header instead of title/subtitle/logo", () => {
    render(
      <AuthCard
        title="Ignored"
        header={<div data-testid="custom-header">Custom header</div>}
      >
        <div />
      </AuthCard>,
    );
    expect(screen.getByTestId("custom-header")).toBeInTheDocument();
    expect(screen.queryByText("Ignored")).not.toBeInTheDocument();
  });

  it("renders footer and actions slots", () => {
    render(
      <AuthCard
        footer={<a href="/signup">Create account</a>}
        actions={<button type="button">Or continue with Google</button>}
      >
        <div />
      </AuthCard>,
    );
    expect(screen.getByRole("link", { name: "Create account" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /continue with google/i })).toBeInTheDocument();
  });

  it("applies dark theme class when theme=dark", () => {
    const { container } = render(
      <AuthCard theme="dark">
        <div />
      </AuthCard>,
    );
    // The outer wrapper div should have the dark class
    expect(container.querySelector(".speedui-theme-dark")).toBeInTheDocument();
  });

  it("merges custom className on outer wrapper", () => {
    const { container } = render(
      <AuthCard className="custom-root">
        <div />
      </AuthCard>,
    );
    expect(container.querySelector(".custom-root")).toBeInTheDocument();
  });

  it("forwards ref to the inner card (not outer wrapper)", () => {
    let refNode: HTMLDivElement | null = null;
    render(
      <AuthCard
        ref={(node) => {
          refNode = node;
        }}
      >
        <div />
      </AuthCard>,
    );
    expect(refNode).toBeInstanceOf(HTMLDivElement);
    // The outer wrapper has data-speedui-auth-card; inner card does not
    expect(refNode).not.toHaveAttribute("data-speedui-auth-card");
  });
});