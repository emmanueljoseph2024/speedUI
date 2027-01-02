import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Table } from "./Table";

interface Row {
  id: number;
  name: string;
  email: string;
}

const COLUMNS = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
];

const ROWS: Row[] = [
  { id: 1, name: "Jane Doe", email: "jane@example.com" },
  { id: 2, name: "John Smith", email: "john@example.com" },
];

describe("Table", () => {
  it("renders column headers", () => {
    render(<Table columns={COLUMNS} rows={ROWS} />);
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Email" })).toBeInTheDocument();
  });

  it("renders row data", () => {
    render(<Table columns={COLUMNS} rows={ROWS} />);
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("John Smith")).toBeInTheDocument();
  });

  it("renders the correct number of rows", () => {
    render(<Table columns={COLUMNS} rows={ROWS} />);
    const tbody = screen.getAllByRole("rowgroup")[1]; // tbody
    expect(within(tbody).getAllByRole("row")).toHaveLength(2);
  });

  it("shows empty state when no rows", () => {
    render(<Table columns={COLUMNS} rows={[]} />);
    expect(screen.getByText("No data")).toBeInTheDocument();
  });

  it("shows custom empty message", () => {
    render(<Table columns={COLUMNS} rows={[]} emptyMessage="No records yet" />);
    expect(screen.getByText("No records yet")).toBeInTheDocument();
  });

  it("supports custom cell render", () => {
    const columns = [
      { key: "name", header: "Name" },
      {
        key: "email",
        header: "Email",
        render: (value: unknown) => <a href={`mailto:${value}`}>{String(value)}</a>,
      },
    ];
    render(<Table columns={columns} rows={ROWS} />);
    const link = screen.getByRole("link", { name: "jane@example.com" });
    expect(link).toHaveAttribute("href", "mailto:jane@example.com");
  });

  it("supports column alignment", () => {
    const columns = [
      { key: "name", header: "Name", align: "left" as const },
      { key: "email", header: "Email", align: "right" as const },
    ];
    render(<Table columns={columns} rows={ROWS} />);
    const nameCell = screen.getByText("Jane Doe");
    expect(nameCell.className).toContain("text-left");
    const emailCell = screen.getByText("jane@example.com");
    expect(emailCell.className).toContain("text-right");
  });

  it("renders caption and actions", () => {
    render(
      <Table
        columns={COLUMNS}
        rows={ROWS}
        caption="Users"
        actions={<button type="button">New</button>}
      />,
    );
    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument();
  });

  it("supports custom getRowKey", () => {
    const rows = [
      { name: "Alice", email: "alice@example.com" },
      { name: "Bob", email: "bob@example.com" },
    ];
    render(
      <Table
        columns={COLUMNS}
        rows={rows}
        getRowKey={(row) => (row as { email: string }).email}
      />,
    );
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });
});