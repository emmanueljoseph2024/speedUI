import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./Select";

const OPTIONS = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
];

describe("Select", () => {
  it("renders options", () => {
    render(<Select options={OPTIONS} />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "United States" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "United Kingdom" })).toBeInTheDocument();
  });

  it("renders placeholder option", () => {
    render(<Select options={OPTIONS} placeholder="Choose a country" />);
    const placeholder = screen.getByRole("option", { name: "Choose a country" });
    expect(placeholder).toBeInTheDocument();
    expect(placeholder).toBeDisabled();
  });

  it("calls onChange when value changes", async () => {
    const onChange = vi.fn();
    render(<Select options={OPTIONS} onChange={onChange} defaultValue="us" />);
    await userEvent.selectOptions(screen.getByRole("combobox"), "uk");
    expect(onChange).toHaveBeenCalled();
  });

  it("applies invalid state", () => {
    render(<Select options={OPTIONS} invalid />);
    const select = screen.getByRole("combobox");
    expect(select).toHaveAttribute("aria-invalid", "true");
    expect(select.className).toContain("border-danger");
  });

  it("merges custom className", () => {
    render(<Select options={OPTIONS} className="custom" />);
    expect(screen.getByRole("combobox")).toHaveClass("custom");
  });

  it("supports disabled", () => {
    render(<Select options={OPTIONS} disabled />);
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("forwards ref", () => {
    let ref: HTMLSelectElement | null = null;
    render(
      <Select
        options={OPTIONS}
        ref={(node) => {
          ref = node;
        }}
      />,
    );
    expect(ref).toBeInstanceOf(HTMLSelectElement);
  });
});