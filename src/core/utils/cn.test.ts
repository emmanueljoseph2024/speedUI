import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("resolves conflicting Tailwind classes — last wins", () => {
    expect(cn("px-4", "px-2")).toBe("px-2");
  });

  it("handles conditional classes", () => {
    // Cast to boolean to prevent no-constant-binary-expression from
    // treating these as compile-time constants — the point of the test
    // is that cn handles runtime truthy/falsy values.
    const hidden = false as boolean;
    const active = true as boolean;
    expect(cn("px-4", hidden && "py-2", active && "text-fg")).toBe("px-4 text-fg");
  });

  it("ignores undefined and null", () => {
    expect(cn("px-4", undefined, null, "py-2")).toBe("px-4 py-2");
  });

  it("handles arrays and objects", () => {
    expect(cn(["px-4", "py-2"])).toBe("px-4 py-2");
    expect(cn({ "px-4": true, "py-2": false })).toBe("px-4");
  });

  it("merges text-color and background-color independently", () => {
    expect(cn("text-fg bg-bg", "text-primary")).toBe("bg-bg text-primary");
  });

  it("returns empty string for no input", () => {
    expect(cn()).toBe("");
  });
});