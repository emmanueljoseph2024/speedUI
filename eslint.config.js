// ESLint 9 Flat Config
// Replaces the legacy .eslintrc.cjs.
//
// The tier-dependency rule (pages → sections → components → primitives → core)
// is the architectural guardrail: each tier may only import from lower tiers.

import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  js.configs.recommended,

  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      // Use the `globals` package: gives every browser + Node global
      // (ResizeObserver, IntersectionObserver, IntersectionObserverEntry,
      // window, document, process, etc.) without listing them by hand.
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
      "react-hooks": reactHooks,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
    },
  },

  // ─────────────────────────────────────────────────────────────
  // Tier-dependency rule
  //   pages → sections → components → primitives → core
  // ─────────────────────────────────────────────────────────────

  {
    files: ["src/core/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/primitives/**",
                "**/components/**",
                "**/sections/**",
                "**/pages/**",
              ],
              message: "core may not import from higher tiers.",
            },
          ],
        },
      ],
    },
  },

  {
    files: ["src/primitives/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/components/**", "**/sections/**", "**/pages/**"],
              message: "primitives may not import from higher tiers.",
            },
          ],
        },
      ],
    },
  },

  {
    files: ["src/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/sections/**", "**/pages/**"],
              message: "components may not import from higher tiers.",
            },
          ],
        },
      ],
    },
  },

  {
    files: ["src/sections/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/pages/**"],
              message: "sections may not import from pages.",
            },
          ],
        },
      ],
    },
  },

  // Ignore build outputs, dependencies, and config files
   {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/coverage/**",
      "**/*.config.*",
      "scripts/*.mjs",
    ],
  },
];