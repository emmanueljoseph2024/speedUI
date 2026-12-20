/**
 * Vitest setup, loaded before every test file.
 *
 * Registered via `test.setupFiles` in vite.config.ts.
 */

// Adds DOM matchers: toBeInTheDocument, toHaveTextContent,
// toHaveAttribute, toBeDisabled, etc.
import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement matchMedia. Some of our components
// (useMediaQuery, responsive sections) call it. Provide a
// minimal implementation so tests don't crash on import.
if (typeof window !== "undefined" && !window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// jsdom doesn't implement ResizeObserver. Radix-style primitives
// and any layout-measuring hook will throw without it.
if (typeof globalThis.ResizeObserver === "undefined") {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;
}

// jsdom doesn't implement IntersectionObserver. Needed by any
// section that fades in on scroll — and by future Playwright
// parity checks.
if (typeof globalThis.IntersectionObserver === "undefined") {
  class IntersectionObserverStub {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds: ReadonlyArray<number> = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  }
  globalThis.IntersectionObserver =
    IntersectionObserverStub as unknown as typeof IntersectionObserver;
}

// jsdom's window.scrollTo is a no-op that logs a warning. Silence it.
if (typeof window !== "undefined") {
  window.scrollTo = () => {};
}