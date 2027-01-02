import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("does not render when closed", () => {
    render(
      <Modal open={false} onClose={vi.fn()}>
        <p>Content</p>
      </Modal>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders dialog when open", () => {
    render(
      <Modal open onClose={vi.fn()} title="Confirm">
        <p>Are you sure?</p>
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirm")).toBeInTheDocument();
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
  });

  it("has aria-modal and labelledby", () => {
    render(
      <Modal open onClose={vi.fn()} title="Test Title">
        <p>Body</p>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby");
  });

  it("closes on Escape key", async () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Test">
        <p>Body</p>
      </Modal>,
    );
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });

  it("does not close on Escape when closeOnEscape is false", async () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} closeOnEscape={false} title="Test">
        <p>Body</p>
      </Modal>,
    );
    await userEvent.keyboard("{Escape}");
    expect(onClose).not.toHaveBeenCalled();
  });

  it("closes on backdrop click", async () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Test">
        <p>Body</p>
      </Modal>,
    );
    // The backdrop is the aria-hidden element with bg-black/50
    const backdrop = document.querySelector('[aria-hidden="true"]');
    if (backdrop) {
      await userEvent.click(backdrop as HTMLElement);
    }
    expect(onClose).toHaveBeenCalled();
  });

  it("does not close on backdrop click when closeOnBackdropClick is false", async () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} closeOnBackdropClick={false} title="Test">
        <p>Body</p>
      </Modal>,
    );
    const backdrop = document.querySelector('[aria-hidden="true"]');
    if (backdrop) {
      await userEvent.click(backdrop as HTMLElement);
    }
    expect(onClose).not.toHaveBeenCalled();
  });

  it("renders footer slot", () => {
    render(
      <Modal
        open
        onClose={vi.fn()}
        title="Test"
        footer={<button type="button">Confirm</button>}
      >
        <p>Body</p>
      </Modal>,
    );
    expect(screen.getByRole("button", { name: "Confirm" })).toBeInTheDocument();
  });

  it("locks body scroll when open", () => {
    render(
      <Modal open onClose={vi.fn()} title="Test">
        <p>Body</p>
      </Modal>,
    );
    expect(document.body.style.overflow).toBe("hidden");
  });
});