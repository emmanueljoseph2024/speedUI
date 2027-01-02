import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./Tabs";

function Demo() {
  return (
    <Tabs defaultValue="a">
      <TabsList aria-label="Demo tabs">
        <TabsTrigger value="a">Tab A</TabsTrigger>
        <TabsTrigger value="b">Tab B</TabsTrigger>
        <TabsTrigger value="c">Tab C</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Content A</TabsContent>
      <TabsContent value="b">Content B</TabsContent>
      <TabsContent value="c">Content C</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("renders all tabs and the active content", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: "Tab A" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab B" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab C" })).toBeInTheDocument();
    expect(screen.getByText("Content A")).toBeInTheDocument();
    expect(screen.queryByText("Content B")).not.toBeInTheDocument();
  });

  it("marks the active tab aria-selected", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: "Tab A" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Tab B" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("switches tabs on click", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("tab", { name: "Tab B" }));
    expect(screen.getByText("Content B")).toBeInTheDocument();
    expect(screen.queryByText("Content A")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab B" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("calls onValueChange on tab click", async () => {
    const onValueChange = vi.fn();
    render(
      <Tabs defaultValue="a" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">CA</TabsContent>
        <TabsContent value="b">CB</TabsContent>
      </Tabs>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("supports controlled mode", async () => {
    const onValueChange = vi.fn();
    render(
      <Tabs value="a" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">CA</TabsContent>
        <TabsContent value="b">CB</TabsContent>
      </Tabs>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    // Controlled — value stays "a" until parent updates
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByText("CA")).toBeInTheDocument();
  });

  it("tabpanel is labelled by its tab", () => {
    render(<Demo />);
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby");
  });

  it("arrow keys navigate tabs", async () => {
    render(<Demo />);
    const tabA = screen.getByRole("tab", { name: "Tab A" });
    tabA.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText("Content B")).toBeInTheDocument();
  });
});