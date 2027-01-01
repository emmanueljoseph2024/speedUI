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

- **npm:** [`speedui-kit`](https://www.npmjs.com/package/speedui-kit)
- **Docs:** https://speedui.emmanuelay897.workers.dev

---

## Install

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

The `<Login />` component renders a complete login form — email and password fields with client-side validation, "Remember me" checkbox, "Forgot password?" link, a "Sign in" button, and a "Sign up" footer link. Submitting runs in **demo mode** by default: a simulated network round-trip (~800ms), then a success state with an animated checkmark.

---

## What you get with zero props

- **Complete UI** — no empty shells, no "configure this first." Every component renders a complete, production-quality page.
- **Client-side validation** — email format, password length, required fields. Errors appear on blur and on submit.
- **Demo mode** — submitting works out of the box (simulated success). No backend required.
- **Accessible** — labels bound to inputs, `aria-invalid` + `aria-describedby` on errors, keyboard-operable, focus management, contrast in both themes.
- **Dark mode** — `theme="dark"` or wrap in `<ThemeProvider theme="dark">`.
- **Motion** — entrance animations, press feedback, error shake, success checkmark draw. Respects `prefers-reduced-motion`.
- **Responsive** — full-viewport layouts, mobile-first.

---

## Customization

### Pass props

```tsx
<Login
  title="Welcome to Acme"
  subtitle="Sign in to manage your projects"
  logo="/logo.png"
  theme="dark"
/>
```

### Bring your own auth

Passing `onSubmit` replaces the demo simulation entirely. The library awaits your promise — loading during, error on rejection, success on resolve.

```tsx
<Login
  onSubmit={async (creds) => {
    await api.login(creds.email, creds.password);
  }}
  onSuccess={() => navigate("/dashboard")}
  onError={(err) => console.error(err)}
/>
```

### Router integration

Links inside components render as plain `<a>`. Plug in React Router, Next, TanStack Router, or anything else with `renderLink`:

```tsx
import { Link as RouterLink } from "react-router-dom";

<Login
  renderLink={({ href, children, ...rest }) => (
    <RouterLink to={href ?? "#"} {...rest}>{children}</RouterLink>
  )}
/>
```

### Slots and children

Add your own content to the form — social login buttons, extra fields, custom footer — without forking the component:

```tsx
<Login footer={<MyFooter />}>
  <GoogleButton />
  <GitHubButton />
</Login>
```

### Theming

Every component accepts a `theme` prop:

```tsx
<Login theme="dark" />
<Login theme={{ primary: "139 92 246" }} />
```

Wrap your app in `<ThemeProvider>` for app-wide defaults:

```tsx
import { ThemeProvider } from "speedui-kit";

<ThemeProvider theme="dark">
  <App />
</ThemeProvider>
```

### Escape hatch

Every component accepts a `className` prop. And every component's source is shown on the docs site with a copy button — take the code, adjust it to your structure, own it.

---

## Components

### Pages — complete, full-viewport pages

| Component | What it renders |
|---|---|
| `<Login />` | Complete login page — form, validation, demo submit, success state |
| `<Signup />` | Complete signup page — name, email, password, confirm password, terms |

### Sections

| Component | What it renders |
|---|---|
| `<AuthCard />` | The shared auth shell — title, subtitle, logo, header/footer slots, theme |

### Components

| Component | What it renders |
|---|---|
| `<Button />` | Variants: primary, secondary, ghost, danger. Sizes: sm, md, lg. Loading state. |
| `<Input />` | Sizes, invalid state, left/right slots, smooth focus ring |
| `<Checkbox />` | Inline label, accessible id association |
| `<Card />` | Surface container with optional header/footer |
| `<Alert />` | Variants: info, success, warning, danger. Optional title, icon, dismiss. |
| `<Spinner />` | Loading indicator — sizes, respects reduced motion |
| `<Link />` | Anchor with `renderLink` for router integration |

### Primitives — headless hooks

| Hook | Purpose |
|---|---|
| `useForm` | Form state, validation, submit lifecycle, demo mode |

### Theme & utilities

| Export | Purpose |
|---|---|
| `ThemeProvider` | App-wide theme context |
| `useTheme` | Access current theme tokens |
| `lightTokens`, `darkTokens` | The token sets |
| `cn` | Class-merge utility (clsx + tailwind-merge) |

---

## TypeScript

Full type definitions are shipped with the package. Import prop types alongside components:

```tsx
import { Login, type LoginProps } from "speedui-kit";
```

If you write a wrapper:

```tsx
function MyLogin(props: LoginProps) {
  return <Login {...props} />;
}
```

---

## FAQ

### Do I need to install Tailwind?

No. The package ships a **precompiled stylesheet**. `import "speedui-kit/styles.css"` is all you need.

### Does it work without a router?

Yes. Links render as plain `<a>`. Use `renderLink` to plug in your router.

### Does it work with React 19?

Yes. `peerDependencies` requires React 18+.

### Where's my data going?

Nowhere. The library is UI-only — it never talks to a backend. Submissions go through `onSubmit` if you pass it, or the demo simulation if not.

### Can I use this commercially?

Yes — see the license on the package.

---

## Docs

Full documentation with live previews, props tables, and copy-source blocks:

**https://speedui.emmanuelay897.workers.dev**

---

## License

MIT