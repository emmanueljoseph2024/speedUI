import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "./ThemeProvider";
import { useTheme } from "./useTheme";

function Probe() {
  const { tokens, isDark } = useTheme();
  return (
    <div>
      <span data-testid="bg">{tokens.bg}</span>
      <span data-testid="is-dark">{String(isDark)}</span>
    </div>
  );
}

describe("ThemeProvider", () => {
  it("defaults to light theme", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("is-dark").textContent).toBe("false");
    expect(screen.getByTestId("bg").textContent).toBe("255 255 255");
  });

  it("applies dark preset", () => {
    render(
      <ThemeProvider theme="dark">
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("is-dark").textContent).toBe("true");
    expect(screen.getByTestId("bg").textContent).toBe("15 23 42");
  });

  it("merges partial token overrides onto light defaults", () => {
    render(
      <ThemeProvider theme={{ primary: "139 92 246" }}>
        <Probe />
      </ThemeProvider>,
    );
    // bg stays at light default even though primary is overridden
    expect(screen.getByTestId("bg").textContent).toBe("255 255 255");
  });

  it("useTheme returns defaults when used outside a provider", () => {
    render(<Probe />);
    expect(screen.getByTestId("is-dark").textContent).toBe("false");
  });
});