/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.{ts,tsx}",
    "!./node_modules/**",
    "!./dist/**",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand ────────────────────────────────────────────
        primary: "rgb(var(--speedui-primary) / <alpha-value>)",
        "primary-hover": "rgb(var(--speedui-primary-hover) / <alpha-value>)",
        "primary-soft": "rgb(var(--speedui-primary-soft) / <alpha-value>)",
        "primary-fg": "rgb(var(--speedui-primary-fg) / <alpha-value>)",

        // ── Neutrals ─────────────────────────────────────────
        bg: "rgb(var(--speedui-bg) / <alpha-value>)",
        surface: "rgb(var(--speedui-surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--speedui-surface-muted) / <alpha-value>)",
        border: "rgb(var(--speedui-border) / <alpha-value>)",
        "border-strong": "rgb(var(--speedui-border-strong) / <alpha-value>)",
        fg: "rgb(var(--speedui-fg) / <alpha-value>)",
        muted: "rgb(var(--speedui-muted) / <alpha-value>)",
        subtle: "rgb(var(--speedui-subtle) / <alpha-value>)",

        // ── Semantic ─────────────────────────────────────────
        success: "rgb(var(--speedui-success) / <alpha-value>)",
        "success-soft": "rgb(var(--speedui-success-soft) / <alpha-value>)",
        warning: "rgb(var(--speedui-warning) / <alpha-value>)",
        "warning-soft": "rgb(var(--speedui-warning-soft) / <alpha-value>)",
        danger: "rgb(var(--speedui-danger) / <alpha-value>)",
        "danger-soft": "rgb(var(--speedui-danger-soft) / <alpha-value>)",
        "danger-fg": "rgb(var(--speedui-danger-fg) / <alpha-value>)",
        info: "rgb(var(--speedui-info) / <alpha-value>)",
      },
      borderRadius: {
        sm: "var(--speedui-radius-sm)",
        DEFAULT: "var(--speedui-radius)",
        lg: "var(--speedui-radius-lg)",
        full: "var(--speedui-radius-full)",
      },
      fontFamily: {
        sans: "var(--speedui-font)",
        mono: "var(--speedui-font-mono)",
      },
      boxShadow: {
        sm: "var(--speedui-shadow-sm)",
        DEFAULT: "var(--speedui-shadow-md)",
        md: "var(--speedui-shadow-md)",
        lg: "var(--speedui-shadow-lg)",
        xl: "var(--speedui-shadow-xl)",
      },
      animation: {
        "speedui-fade-in":
          "speedui-fade-in var(--speedui-duration-base) var(--speedui-ease-out)",
        "speedui-fade-out":
          "speedui-fade-out var(--speedui-duration-fast) var(--speedui-ease-in)",
        "speedui-slide-up":
          "speedui-slide-up var(--speedui-duration-slow) var(--speedui-ease-out)",
        "speedui-scale-in":
          "speedui-scale-in var(--speedui-duration-base) var(--speedui-ease-out)",
        "speedui-shake": "speedui-shake 400ms linear",
        "speedui-spin": "speedui-spin 1s linear infinite",
        "speedui-pulse":
          "speedui-pulse 2s var(--speedui-ease-in-out) infinite",
        "speedui-pop":
          "speedui-pop var(--speedui-duration-slow) var(--speedui-ease-out)",
        "speedui-check":
          "speedui-check-draw 400ms var(--speedui-ease-out) 100ms forwards",
      },
    },
  },
  plugins: [],
};