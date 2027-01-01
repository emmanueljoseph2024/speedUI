# SpeedUI

Complete, customizable React UI components. Install once, import, and render a full production-quality page with zero configuration.

```tsx
import { Login } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Login />;
}
```

That's a complete, accessible, animated login page. No Tailwind setup, no provider, no router, no config.

- **npm:** `speedui-kit`
- **Docs:** https://speedui.emmanuelay897.workers.dev
- **Repo:** https://github.com/emmanueljoseph2024/speedUI

---

## The product promise

Five architectural laws govern every component in this library. They are checked in review and enforced by CI:

1. **Zero-prop render** — every exported component renders a complete, production-quality UI with no props. `<Login />` is not an empty shell — it *is* a login page.
2. **Real defaults** — default text, images, colors, layout, and behavior live inside the component. Props *override*, they never *enable*.
3. **Progressive customization** — Props → Slots → Theme → className → Eject. Each layer composes with the others.
4. **UI-only, never logic** — components render UI, validate client-side, and emit callbacks. They never talk to your backend. A clearly-labeled demo mode handles zero-prop render.
5. **Self-contained** — no required provider, router, or build config. If a component needs context, it provides its own with a default.

The five laws are the constitution. Every decision — existing or future — is checked against them.

---

## Quick start

```bash
npm install speedui-kit
```

```tsx
import { Login } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Login />;
}
```

The `<Login />` component renders:
- A complete login form with email + password fields, validation, remember-me checkbox, "Forgot password?" link, "Sign in" button, "Sign up" footer link
- Demo mode on submit — simulates a network round-trip (~800ms), then shows the success state with an animated checkmark draw
- Full dark mode support via `theme="dark"`
- Full accessibility — labels, ARIA, keyboard navigation, error announcements

### Customization

```tsx
<Login
  title="Welcome to Acme"
  subtitle="Sign in to manage your projects"
  logo="/logo.png"
  theme="dark"
  onSubmit={async (creds) => {
    await api.login(creds.email, creds.password);
  }}
  onSuccess={() => navigate("/dashboard")}
  onError={(err) => console.error(err)}
/>
```

Passing `onSubmit` replaces the demo simulation entirely. The library awaits your promise — loading during, error on rejection, success on resolve.

---

## The component model — three tiers

Components are organized in three tiers, with a strict dependency rule: **each tier imports only from tiers below it**.

```
pages      (complete, full-viewport pages)
  ↓
sections   (full section shells)
  ↓
components (atoms — buttons, inputs, etc.)
  ↓
primitives (headless hooks — no JSX, no styling)
  ↓
core       (tokens, theme, utilities, types)
```

| Tier | Examples | Developer gets |
|---|---|---|
| **Components** | `Button`, `Input`, `Card`, `Alert`, `Spinner`, `Checkbox`, `Link` | An atom |
| **Sections** | `AuthCard` | A full section shell |
| **Pages** | `Login` | A complete working page |

The architectural rule is enforced by `eslint.config.js` — `no-restricted-imports` blocks each tier from importing higher tiers. The architecture cannot rot.

### Why this works

- **Tree-shaking** — importing `<Login />` pulls in Login + its dependency chain only. Installing the whole package costs nothing at runtime for unused components.
- **One mental model** — the same four customization mechanisms (props → slots → theme → className) work at every tier.
- **A Page is a section-shaped composition** with full-bleed layout, its own state, and complete defaults. Not a different kind of thing — a different scale.

---

## How it works — the CSS pipeline

The library ships **two artifacts**, wired together by `package.json` exports:

| Artifact | File | Built by |
|---|---|---|
| JavaScript | `dist/index.js` + `dist/index.cjs` + `dist/index.d.ts` | `vite build` + `tsc` |
| CSS | `styles/speedui.css` | `tailwindcss` CLI |

### The style chain — how a color reaches the browser

```
tokens.css          (raw RGB values — the single source of truth)
    ↓
tailwind.config.js  (maps token names → Tailwind utilities)
    ↓
Component .tsx      (uses Tailwind class names, e.g. className="bg-primary")
    ↓
Tailwind CLI        (scans .tsx files, emits a CSS rule per used class)
    ↓
styles/speedui.css  (the compiled stylesheet — published)
    ↓
Consumer imports:   import "speedui-kit/styles.css"
```

**Critical rule:** Tailwind scans component source files to decide which CSS rules to emit. **Only classes that appear in source get compiled.** Change a component to use a new Tailwind class → `build:styles` must re-run, or that class's CSS rule doesn't exist.

**`@import` ordering:** In `src/styles-entry.css`, the token `@import` must come **before** `@tailwind` directives. Per CSS spec, `@import` must precede all other rules — Tailwind v3 silently drops an `@import` placed after `@tailwind`. If it drops, the `:root { --speedui-* }` block never reaches the compiled CSS, and every token-based rule becomes invalid.

### Theming

Design tokens are CSS custom properties on the root element. `theme="dark"` applies a token preset class. `theme={{ primary: "#6366f1" }}` sets inline custom properties. `ThemeProvider` sets app-wide defaults; a prop overrides per instance.

Color values are stored as **space-separated RGB channels** (e.g. `99 102 241`), not hex — required for Tailwind's opacity modifiers (`bg-primary/50` compiles to `rgb(var(--speedui-primary) / 0.5)`).

---

## Codebase architecture

```
speedui/
├── package.json                Monorepo root — orchestration scripts, shared dev deps
├── pnpm-workspace.yaml         Workspace list: src, docs, playground
├── eslint.config.js            ESLint 9 flat config + the tier dependency rule
├── tsconfig.json               Root TS config
│
├── src/                        ← THE PUBLISHABLE PACKAGE (name: speedui-kit)
│   ├── package.json            Package manifest — exports, files, peerDependencies
│   ├── index.ts                THE PUBLIC SURFACE — only this is imported
│   ├── tsconfig.json           Authoring TS config (includes tests)
│   ├── tsconfig.build.json     Build TS config (excludes tests, emits .d.ts)
│   ├── vite.config.ts          Library build — ESM + CJS + .d.ts via vite-plugin-dts
│   ├── tailwind.config.js      Maps tokens → Tailwind utilities
│   ├── postcss.config.js       PostCSS — tailwindcss + autoprefixer
│   ├── styles-entry.css        CSS entry: @import tokens → @tailwind layers → animations
│   │
│   ├── core/                   TIER 0 — foundation
│   │   ├── utils/
│   │   │   ├── cn.ts           Class-merge util (clsx + tailwind-merge)
│   │   │   ├── types.ts        ThemeTokens, Theme, RenderLink, LinkProps
│   │   │   ├── cn.test.ts
│   │   ├── theme/
│   │   │   ├── ThemeProvider.tsx  App-wide theme context (React context + wrapper div)
│   │   │   ├── useTheme.ts     Hook — returns context, defaults if no provider
│   │   │   ├── tokens.ts       TS mirror of tokens.css + tokenToCssVar map + tokensToStyle
│   │   │   ├── index.ts        Barrel
│   │   │   ├── ThemeProvider.test.tsx
│   │   ├── styles/
│   │   │   └── tokens.css      All CSS custom properties (light + .speedui-theme-dark)
│   │
│   ├── primitives/             TIER 1 — headless hooks (no JSX, no styling)
│   │   ├── useForm.ts          Form state, validation, submit lifecycle, demo mode
│   │   ├── useForm.test.ts
│   │   ├── index.ts
│   │
│   ├── components/             TIER 2 — atoms
│   │   ├── Button/             Variants, sizes, loading, forwardRef
│   │   ├── Input/              Sizes, invalid state, left/right slots
│   │   ├── Checkbox/           Inline label, useId association
│   │   ├── Card/               Header/footer slots, hover lift when elevated
│   │   ├── Alert/              Variants (info/success/warning/danger), dismiss, slide-up
│   │   ├── Spinner/            Sizes, role=status, reduced-motion aware
│   │   ├── Link/               renderLink integration for routers
│   │   ├── index.ts            Barrel
│   │   └── */                  Each folder has Component.tsx, .types.ts, index.ts, .test.tsx
│   │
│   ├── sections/               TIER 3 — sections
│   │   ├── AuthCard/           The shared auth shell (title, subtitle, logo, slots)
│   │   ├── index.ts
│   │
│   ├── pages/                  TIER 4 — complete pages
│   │   ├── Login/
│   │   │   ├── Login.tsx           The reference page — composition of AuthCard + form
│   │   │   ├── Login.types.ts      LoginProps
│   │   │   ├── Login.defaults.ts   LOGIN_DEFAULTS + LoginCredentials
│   │   │   ├── Login.test.tsx      14 behavior tests
│   │   │   ├── Login.zero-prop.test.tsx  9 gate tests — enforces the outcome
│   │   │   ├── index.ts
│   │   ├── index.ts
│   │
│   ├── styles/
│   │   └── speedui.css         COMPILED OUTPUT (generated by build:styles — committed)
│   │
│   └── dist/                   BUILD OUTPUT (generated by build — gitignored)
│
├── scripts/
│   └── build-styles.mjs        Tailwind compilation script (invoked by build:styles)
│
├── docs/                       ← DOCS SITE (deployed to Cloudflare Workers)
│   ├── package.json            Depends on speedui-kit ^0.1.0 (from npm, not workspace)
│   ├── vite.config.ts          Aliases speedui-kit → ../src (live source during dev)
│   ├── wrangler.jsonc          Cloudflare Workers config (assets = ./dist)
│   ├── index.html
│   ├── src/
│   │   ├── main.tsx            Mounts <App />
│   │   ├── App.tsx             Docs shell
│   │   ├── components/
│   │   │   ├── Preview.tsx     Renders a live example in a framed box
│   │   │   ├── CodeBlock.tsx   Copy-to-clipboard code block
│   │   ├── pages/
│   │   │   └── LoginDocs.tsx   The Login docs page — live preview + props + copy source
│   └── dist/                   Build output (gitignored)
│
├── playground/                 ← DEV SANDBOX (not deployed)
│   ├── package.json            Depends on speedui-kit workspace:*
│   ├── vite.config.ts          Aliases speedui-kit → ../src (live source)
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx             Five Login variants (default, dark, custom, onSubmit, children)
│
└── .github/workflows/ci.yml    CI: lint, typecheck, build styles, build lib, test (incl. zero-prop gate)
```

### File-by-file — what each does and how it's used

#### Root

| File | Purpose |
|---|---|
| `package.json` | Monorepo orchestration scripts. `dev` starts the playground, `build` builds the library + styles, `verify:zero-prop` runs the gate, `lint`/`typecheck`/`test` run across all packages. |
| `pnpm-workspace.yaml` | Lists the workspace packages (`src`, `docs`, `playground`). pnpm links them together — `"speedui-kit": "workspace:*"` resolves to `src/`. |
| `eslint.config.js` | ESLint 9 flat config. Contains the **tier dependency rule** — `no-restricted-imports` blocks `core` from importing `components`, `components` from importing `pages`, etc. Architecture enforced mechanically. |

#### `src/` — the publishable library

| File | Purpose |
|---|---|
| `src/index.ts` | **The public surface.** Exports only components + their prop types + a few named utilities. Nothing internal leaks. This file *is* the contract. |
| `src/package.json` | The package manifest — `name: "speedui-kit"`, `exports` map (`"."` → dist, `"./styles.css"` → compiled CSS), `files: ["dist", "styles"]`, `peerDependencies: react >= 18`. |
| `src/vite.config.ts` | Library build config — ESM + CJS output, `vite-plugin-dts` for `.d.ts` rollup, externalizes React. |
| `src/tsconfig.json` | Authoring TS config — includes tests, enables strict mode + `verbatimModuleSyntax`. |
| `src/tsconfig.build.json` | Build TS config — excludes tests/config/vite, used by `tsc --emitDeclarationOnly` to produce clean `.d.ts`. |
| `src/tailwind.config.js` | Maps design tokens to Tailwind utilities. `colors.primary` → `rgb(var(--speedui-primary) / <alpha-value>)`. `content` globs scan `src/**/*.{ts,tsx}`. |
| `src/styles-entry.css` | The Tailwind entry file. `@import` tokens first → `@tailwind base/components/utilities` → all `@keyframes` + `.speedui-animate-*` utilities + the reduced-motion block. |
| `src/styles/speedui.css` | **Compiled output** — the actual CSS shipped to consumers. Generated by `build:styles`. Committed to git so `pnpm install` works without rebuilding. |
| `src/dist/*` | **Build output** — `index.js`, `index.cjs`, `index.d.ts`, source maps. Generated by `build`. Gitignored. |

#### `src/core/` — Tier 0 (foundation)

| File | Purpose |
|---|---|
| `core/styles/tokens.css` | All CSS custom properties — brand colors, neutrals, semantic (success/warning/danger/info), shape, typography, shadows, motion. Both `:root` (light) and `.speedui-theme-dark`. **The single source of truth for every color value.** |
| `core/theme/tokens.ts` | TypeScript mirror of `tokens.css` — `lightTokens`, `darkTokens` (as `ThemeTokens` objects), `tokenToCssVar` map, `tokensToStyle()` to convert a `Partial<ThemeTokens>` override into inline CSS variables. Must stay in sync with `tokens.css`. |
| `core/theme/ThemeProvider.tsx` | App-wide theme context. Wraps children in a div with the resolved tokens as inline CSS variables + the dark class. `useMemo`-d context value; exposes `tokens`, `isDark`, `resolveTheme`. |
| `core/theme/useTheme.ts` | Hook that reads the theme context. Returns a **default context** (light theme) when used outside a provider — so components never crash if the consumer doesn't wrap their app. Enforces Law 5. |
| `core/utils/cn.ts` | `cn(...)` — combines `clsx` (conditional classes) + `tailwind-merge` (conflict resolution). `cn("px-4", "px-2")` → `"px-2"`. Used by every component. |
| `core/utils/types.ts` | `ThemeTokens` interface (all 34 tokens), `Theme` union (`"light" \| "dark" \| Partial<ThemeTokens>`), `RenderLink` (router integration), `LinkProps`. The shared type contract. |

#### `src/primitives/` — Tier 1 (headless hooks)

| File | Purpose |
|---|---|
| `primitives/useForm.ts` | Form state hook — `values`, `errors`, `touched`, `status` (idle/submitting/success/error), `setValue`, `setFieldTouched`, `fieldProps`, `handleSubmit`, `reset`. **Demo mode** is built in: when no `onSubmit` is passed, submit simulates a delay and resolves. When `onSubmit` is passed, that path runs instead. This single hook powers `Login`, `Signup`, and any future form. |

#### `src/components/` — Tier 2 (atoms)

Each component folder contains `Component.tsx` (implementation), `Component.types.ts` (prop types), `index.ts` (barrel), and `Component.test.tsx`.

| File | Purpose |
|---|---|
| `components/Button/Button.tsx` | Variants: primary/secondary/ghost/danger. Sizes: sm/md/lg. Loading state, left/right icons, `forwardRef`. Uses `bg-primary-hover` on hover, `active:scale-[0.98]` press feedback, `speedui-animate-spin` for the loading spinner. |
| `components/Input/Input.tsx` | Sizes, `invalid` state (red border + `aria-invalid`), left/right slots (icons), smooth border transition, `hover:border-border-strong`. |
| `components/Checkbox/Checkbox.tsx` | Inline label, `useId` for stable id association, accent color via `accent-[rgb(var(--speedui-primary))]`. |
| `components/Card/Card.tsx` | Surface container with optional `header`/`footer` slots. When `elevated`, gets `shadow-sm` at rest → `shadow-md` on hover — subtle lift for clickable cards. |
| `components/Alert/Alert.tsx` | Inline status banner — variants `info`/`success`/`warning`/`danger`. Uses semantic `-soft` tokens (`bg-success-soft` etc.), optional title + icon + dismiss, `speedui-animate-slide-up` entrance. |
| `components/Spinner/Spinner.tsx` | Loading indicator — outer `role="status"` for a11y, inner `speedui-animate-spin` visual, respects `prefers-reduced-motion`. |
| `components/Link/Link.tsx` | Anchor with `renderLink` prop for router integration (React Router, Next, TanStack). Default: plain `<a>`. Underline variant, `speedui-animate-fade-in`-compatible transitions. |

#### `src/sections/` — Tier 3

| File | Purpose |
|---|---|
| `sections/AuthCard/AuthCard.tsx` | The shared auth shell — full-viewport wrapper (`bg-surface`) + centered card (`max-w-md`, `bg-bg`, `shadow-lg`). Slots: `title`, `subtitle`, `logo`, `header` (replaces title/subtitle/logo), `footer`, `actions`, `children`. `theme` prop override. Card has `speedui-animate-slide-up` entrance. Used by `Login` and future `Signup`/`PasswordReset`. |

#### `src/pages/` — Tier 4

| File | Purpose |
|---|---|
| `pages/Login/Login.tsx` | **The reference page.** Composes `AuthCard` + `useForm` + `Input` + `Button` + `Checkbox` + `Alert` + `Link` + `Spinner`. With no props: renders complete login form, validates email + password, simulates submit (demo mode). With `onSubmit`: replaces the simulation. **Success state** shows a green circle that **pops in** + a checkmark that **draws itself** (SVG `stroke-dasharray` animation). **Error state** shakes the field container. |
| `pages/Login/Login.defaults.ts` | All default text (`LOGIN_DEFAULTS`) + the `LoginCredentials` type. Every string the zero-prop `<Login />` renders lives here — auditable in one place. Enforces Law 2. |
| `pages/Login/Login.types.ts` | `LoginProps` — the full prop contract (title, subtitle, logo, theme, onSubmit, onSuccess, onError, hrefs, hide* flags, renderLink, children, footer, actions, className). |
| `pages/Login/Login.zero-prop.test.tsx` | **The gate.** 9 tests that enforce the product promise: renders without throwing, complete page, accessible names, form landmark, links are anchors, empty-submit errors, demo-mode success, keyboard tab order, no console warnings. CI blocks any merge that breaks these. |

#### `scripts/`

| File | Purpose |
|---|---|
| `scripts/build-styles.mjs` | Runs Tailwind CLI on `src/styles-entry.css` → `src/styles/speedui.css`. Resolves the local `tailwindcss` binary (Windows `.cmd` shim workaround — calls `node` on `cli.js` directly). Empty-output check warns (expected in early dev). Invoked by `pnpm build:styles`. |

#### `docs/` — deployed documentation site

| File | Purpose |
|---|---|
| `docs/package.json` | Docs app deps — `speedui-kit: ^0.1.0` (from npm registry, so Cloudflare can install it). `prebuild` runs `node ../scripts/build-styles.mjs` before `vite build`. |
| `docs/vite.config.ts` | Aliases `speedui-kit` → `../src/index.ts` and `speedui-kit/styles.css` → `../src/styles/speedui.css`. During local dev, the docs use **live source**, not the published package. |
| `docs/wrangler.jsonc` | Cloudflare Workers config — `assets.directory: "./dist"`, SPA fallback (`not_found_handling: "single-page-application"`). |
| `docs/src/main.tsx` | Mounts `<App />`, imports `speedui-kit/styles.css`. |
| `docs/src/App.tsx` | Docs shell — header + `<LoginDocs />`. |
| `docs/src/pages/LoginDocs.tsx` | The Login docs page — install snippet with copy, live `<Login />` preview, onSubmit example, full props table, copy-source block. **This page IS the escape hatch.** |
| `docs/src/components/Preview.tsx` | Renders a live example in a framed box. |
| `docs/src/components/CodeBlock.tsx` | Copy-to-clipboard code display with a "Copy" button. No syntax highlighter (keeps deps minimal). |

#### `playground/` — local dev sandbox (not deployed)

| File | Purpose |
|---|---|
| `playground/src/App.tsx` | Renders `<Login />` in five variants via a selector: default (zero props), dark theme (`ThemeProvider`), custom text + logo, with `onSubmit` (1.2s async), with children (Google/GitHub buttons). Exercises every customization path. |

#### `.github/workflows/ci.yml`

| File | Purpose |
|---|---|
| `ci.yml` | Runs on every push and PR: lint → typecheck → build:styles → build library → test (including the zero-prop gate). Any failure blocks the merge. **The outcome made mechanical.** |

---

## Build commands — reference

Run from the repo root (`speedui/`) unless noted.

| Command | What it does |
|---|---|
| `pnpm install` | Installs all workspace dependencies + links workspace packages |
| `pnpm dev` | Starts the playground dev server (port 5173) — pre-compiles styles, Vite serves live source |
| `pnpm docs:dev` | Starts the docs dev server (port 5174) — pre-compiles styles, Vite serves live source |
| `pnpm build:styles` | Compiles `src/styles-entry.css` → `src/styles/speedui.css` (Tailwind CLI) |
| `pnpm --filter speedui-kit build` | Builds the library — `vite build` (JS) + `tsc` (`.d.ts`) → `src/dist/` |
| `pnpm build` | Runs `speedui-kit build` + `build:styles` (full library build) |
| `pnpm lint` | ESLint across the repo (includes tier-rule enforcement) |
| `pnpm typecheck` | `tsc --noEmit` in all packages |
| `pnpm test` | Vitest — all 64 tests including the 9 zero-prop gate tests |
| `pnpm verify:zero-prop` | Runs only the zero-prop gate tests (the outcome check) |
| `cd src && pnpm pack` | Packs the library into `speedui-kit-0.1.0.tgz` (for local testing) |
| `cd src && npm publish` | Publishes the package to npm (bumps version first) |
| `cd docs && pnpm build` | Builds the docs site → `docs/dist/` |
| `pnpm --filter playground typecheck` | Typechecks the playground only |
| `pnpm --filter docs typecheck` | Typechecks the docs only |

### Build order — when to run what

**After changing a component's styles (new Tailwind class in a `.tsx`):**
```bash
pnpm build:styles   # recompile CSS — the new class's rule must be emitted
```

**After changing component logic (no new classes):**
No build needed — the playground/docs dev servers pick it up via HMR.

**Before publishing to npm:**
```bash
pnpm --filter speedui-kit build   # rebuild dist/
pnpm build:styles                  # rebuild CSS
cd src && npm publish
```

**Before deploying docs:**
```bash
cd docs && pnpm build              # prebuild runs styles, then vite build
```
Cloudflare's build does this automatically from Git.

---

## Development workflow

1. **Edit a component** in `src/`
2. **Check it in the playground** — `pnpm dev` → `http://localhost:5173`, switch variants to see it in different states
3. **Run the tests** — `pnpm test` — the zero-prop gate must stay green
4. **Rebuild styles** if you added new Tailwind classes — `pnpm build:styles` (or restart the dev server — the `predev` hook handles it)
5. **Rebuild the library** before publishing — `pnpm --filter speedui-kit build`

### The stale-CSS trap (read this before debugging)

The playground and docs import `"speedui-kit/styles.css"` via a Vite alias that points to `src/styles/speedui.css` — a **compiled artifact**. Vite does **not** regenerate it when you edit source. If you add a new Tailwind class to a component and don't rebuild styles, the class's CSS rule won't exist → the change doesn't appear.

Both `playground` and `docs` have `predev`/`prebuild` hooks that run `node ../scripts/build-styles.mjs` first — so a fresh `pnpm dev` always compiles fresh styles. **But if you add a new class while the dev server is already running**, you need to restart the dev server (or manually run `pnpm build:styles`). HMR handles JS changes instantly; the CSS artifact does not.

---

## Design system

| Category | Tokens |
|---|---|
| **Brand** | `primary` (indigo-500), `primaryHover`, `primarySoft`, `primaryFg` |
| **Neutrals** | `bg`, `surface`, `surfaceMuted`, `border`, `borderStrong`, `fg`, `muted`, `subtle` |
| **Semantic** | `success` + `successSoft`, `warning` + `warningSoft`, `danger` + `dangerSoft` + `dangerFg`, `info` |
| **Shape** | `radiusSm` (4px), `radius` (8px), `radiusLg` (12px), `radiusFull` |
| **Typography** | `font` (Inter → system stack), `fontMono` (JetBrains Mono → system stack) |
| **Shadows** | `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl` |
| **Motion** | `durationFast` (150ms), `durationBase` (200ms), `durationSlow` (300ms), `durationSlower` (500ms); `easeOut`, `easeIn`, `easeInOut`, `easeSpring` |

### Animations

| Class | Use |
|---|---|
| `speedui-animate-fade-in` | Appearing content (200ms, ease-out) |
| `speedui-animate-fade-out` | Dismissals, exits (150ms, ease-in) |
| `speedui-animate-slide-up` | Alerts, dropdowns, success states — **the default for appearing content** (300ms, ease-out) |
| `speedui-animate-scale-in` | Modals, dialogs (200ms, ease-out) |
| `speedui-animate-shake` | Validation errors, failed actions (400ms, linear) |
| `speedui-animate-spin` | Loading spinners (1s, linear, infinite) |
| `speedui-animate-pulse` | Skeleton loaders (2s, ease-in-out, infinite) |
| `speedui-animate-pop` | Success icon, notification dot — **spring overshoot** (300ms, ease-out) |
| `speedui-animate-check` | Checkmark draw — SVG `stroke-dashoffset` animation (400ms, ease-out, 100ms delay) |

All animations are neutralized under `@media (prefers-reduced-motion: reduce)` — the accessibility guarantee.

---

## Testing

| Test file | Covers |
|---|---|
| `core/utils/cn.test.ts` | Class merging, conflict resolution, conditionals |
| `core/theme/ThemeProvider.test.tsx` | Light/dark presets, partial overrides, `useTheme` fallback outside provider |
| `primitives/useForm.test.ts` | Validation, submit lifecycle, demo mode, error path, reset |
| `components/Button/Button.test.tsx` | Rendering, click, loading, disabled, ref forwarding |
| `components/Link/Link.test.tsx` | Plain anchor, `renderLink`, click pass-through |
| `sections/AuthCard/AuthCard.test.tsx` | Slots, title levels, logo, dark theme, ref forwarding |
| `pages/Login/Login.test.tsx` | Full behavior — validation, submit, demo success, error, hide flags, children, renderLink |
| `pages/Login/Login.zero-prop.test.tsx` | **The gate** — enforces the product promise |

**64 tests total.** The zero-prop gate (9 tests) is the most important — it's the outcome made mechanical. If `<Login />` stops rendering a complete page with no props, CI fails and blocks the merge.

---

## Publishing

```bash
# From repo root
pnpm --filter speedui-kit build
pnpm build:styles

# From src/
cd src
npm publish
```

**Token setup:** publishing requires either an interactive OTP or a granular access token with "Bypass 2FA" enabled. The bypass-2FA token works for direct publishing until **January 2027** — after that, use **Trusted Publishing (OIDC)** via GitHub Actions.

**Publishing checklist:**
1. Version bumped in `src/package.json`
2. `src/dist/` and `src/styles/speedui.css` rebuilt
3. `npm pack --dry-run` reviewed (no test files, no stray artifacts)
4. `npm publish`

---

## Deployment (docs)

The docs site deploys to **Cloudflare Workers with Static Assets**.

**Cloudflare configuration:**
- **Root directory:** `docs`
- **Build command:** `pnpm build`
- **Deploy command:** `npx wrangler deploy`
- **Live URL:** https://speedui.emmanuelay897.workers.dev

Every push to `main` triggers an auto-deploy. Preview builds are enabled — every PR gets a preview URL.

---

## License

MIT