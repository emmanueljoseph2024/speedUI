import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows content on hover after delay", () => {
    render(
      <Tooltip content="Help text">
        <button>Hover me</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button");
    // fireEvent.mouseEnter dispatches through React's synthetic event system
    // (raw dispatchEvent bypasses React's delegation and won't fire the handler)
    fireEvent.mouseEnter(trigger);
    // Not visible yet (before delay)
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    // Advance timers past delay
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    expect(screen.getByText("Help text")).toBeInTheDocument();
  });

  it("hides on mouse leave", () => {
    render(
      <Tooltip content="Help text">
        <button>Hover me</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button");
    fireEvent.mouseEnter(trigger);
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows on focus (keyboard accessibility)", () => {
    render(
      <Tooltip content="Help text">
        <button>Focus me</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button");
    act(() => {
      trigger.focus();
      vi.advanceTimersByTime(350);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("does not show when disabled", () => {
    render(
      <Tooltip content="Help" disabled>
        <button>Hover</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button");
    fireEvent.mouseEnter(trigger);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});