import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dashboard } from "./Dashboard";
import { DASHBOARD_DEFAULTS } from "./Dashboard.defaults";

describe("Dashboard", () => {
  it("renders a complete dashboard with zero props", () => {
    render(<Dashboard />);
    // Title
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      DASHBOARD_DEFAULTS.title,
    );
    // Subtitle
    expect(screen.getByText(DASHBOARD_DEFAULTS.subtitle)).toBeInTheDocument();
    // All nav items
    for (const item of DASHBOARD_DEFAULTS.navItems) {
      expect(screen.getByText(item.label)).toBeInTheDocument();
    }
    // All stat values
    for (const stat of DASHBOARD_DEFAULTS.stats) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
    }
    // All activity items
    for (const item of DASHBOARD_DEFAULTS.activity) {
      expect(screen.getByText(item.description)).toBeInTheDocument();
    }
  });

  it("respects custom title and subtitle", () => {
    render(<Dashboard title="My Board" subtitle="Custom subtitle" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "My Board",
    );
    expect(screen.getByText("Custom subtitle")).toBeInTheDocument();
  });

  it("renders custom nav items", () => {
    render(
      <Dashboard
        navItems={[
          { id: "a", label: "Custom A" },
          { id: "b", label: "Custom B" },
        ]}
      />,
    );
    expect(screen.getByText("Custom A")).toBeInTheDocument();
    expect(screen.getByText("Custom B")).toBeInTheDocument();
    expect(screen.queryByText("Overview")).not.toBeInTheDocument();
  });

  it("calls onNavClick when a nav item is clicked", async () => {
    const onNavClick = vi.fn();
    render(<Dashboard onNavClick={onNavClick} />);
    await userEvent.click(screen.getByText("Overview"));
    expect(onNavClick).toHaveBeenCalledWith("overview");
  });

  it("renders custom stats", () => {
    render(
      <Dashboard
        stats={[
          { id: "custom", label: "Custom Metric", value: "999" },
        ]}
      />,
    );
    expect(screen.getByText("Custom Metric")).toBeInTheDocument();
    expect(screen.getByText("999")).toBeInTheDocument();
    // Default stats should not render
    expect(screen.queryByText("12,480")).not.toBeInTheDocument();
  });

  it("renders custom activity", () => {
    render(
      <Dashboard
        activity={[
          { id: "x", description: "Custom activity", timestamp: "now" },
        ]}
      />,
    );
    expect(screen.getByText("Custom activity")).toBeInTheDocument();
  });

  it("renders children in the content region", () => {
    render(
      <Dashboard>
        <div data-testid="child-content">Extra</div>
      </Dashboard>,
    );
    expect(screen.getByTestId("child-content")).toBeInTheDocument();
  });

  it("renders topBarActions and sidebarFooter slots", () => {
    render(
      <Dashboard
        topBarActions={<button type="button">New</button>}
        sidebarFooter={<a href="/help">Help</a>}
      />,
    );
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Help" })).toBeInTheDocument();
  });

  it("applies dark theme class when theme=dark", () => {
    const { container } = render(<Dashboard theme="dark" />);
    expect(container.querySelector(".speedui-theme-dark")).toBeInTheDocument();
  });

  it("delta direction renders correct color", () => {
    render(<Dashboard />);
    // Default stats include a "down" delta ("-2.3%") — should have danger class
    const downDelta = screen.getByText("-2.3%");
    expect(downDelta.className).toContain("text-danger");
    // And an "up" delta ("+12.4%") — should have success class
    const upDelta = screen.getByText("+12.4%");
    expect(upDelta.className).toContain("text-success");
  });
});