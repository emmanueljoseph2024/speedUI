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
        primary: "rgb(var(--speedui-primary) / <alpha-value>)",
        bg: "rgb(var(--speedui-bg) / <alpha-value>)",
        fg: "rgb(var(--speedui-fg) / <alpha-value>)",
        muted: "rgb(var(--speedui-muted) / <alpha-value>)",
        border: "rgb(var(--speedui-border) / <alpha-value>)",
        danger: "rgb(var(--speedui-danger) / <alpha-value>)",
      },
      borderRadius: {
        DEFAULT: "var(--speedui-radius)",
      },
      fontFamily: {
        sans: "var(--speedui-font)",
      },
    },
  },
  plugins: [],
};