import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from "./Dropdown";

function Demo({ onSelect = vi.fn() }: { onSelect?: () => void }) {
  return (
    <Dropdown>
      <DropdownTrigger>Options</DropdownTrigger>
      <DropdownContent>
        <DropdownItem onSelect={onSelect}>Edit</DropdownItem>
        <DropdownItem onSelect={onSelect}>Delete</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

describe("Dropdown", () => {
  it("does not render content initially", () => {
    render(<Demo />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Options" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("opens content on trigger click", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Options" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Edit" })).toBeInTheDocument();
  });

  it("calls onSelect and closes on item click", async () => {
    const onSelect = vi.fn();
    render(<Demo onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "Options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Options" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes on outside click", async () => {
    render(
      <div>
        <Demo />
        <button>Outside</button>
      </div>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Options" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("supports controlled open", async () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dropdown open={false} onOpenChange={onOpenChange}>
        <DropdownTrigger>Options</DropdownTrigger>
        <DropdownContent>
          <DropdownItem>Edit</DropdownItem>
        </DropdownContent>
      </Dropdown>,
    );
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Options" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    // Controlled — stays closed until parent updates
    rerender(
      <Dropdown open={true} onOpenChange={onOpenChange}>
        <DropdownTrigger>Options</DropdownTrigger>
        <DropdownContent>
          <DropdownItem>Edit</DropdownItem>
        </DropdownContent>
      </Dropdown>,
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });
});