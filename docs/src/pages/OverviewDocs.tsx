import { useState, type ReactNode } from "react";
import { CodeBlock } from "../components/CodeBlock";

export function OverviewDocs(): ReactNode {
  const [copiedInstall, setCopiedInstall] = useState(false);

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm install speedui-kit");
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
        SpeedUI
      </h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 18, marginBottom: 24 }}>
        Complete, customizable React UI components. Install once, import, and render a full
        production-quality page with zero configuration.
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 32 }}>Install</h2>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "rgb(var(--speedui-surface))",
          border: "1px solid rgb(var(--speedui-border))",
          borderRadius: 8,
          padding: "10px 14px",
          fontFamily: "ui-monospace, monospace",
          fontSize: 14,
        }}
      >
        <code style={{ flex: 1 }}>npm install speedui-kit</code>
        <button
          type="button"
          onClick={copyInstall}
          style={{
            padding: "4px 10px",
            border: "1px solid rgb(var(--speedui-border))",
            borderRadius: 4,
            background: "rgb(var(--speedui-bg))",
            cursor: "pointer",
            fontSize: 12,
          }}
        >
          {copiedInstall ? "Copied" : "Copy"}
        </button>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Quick start</h2>
      <CodeBlock
        code={`import { Login } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Login />;
}`}
        language="tsx"
        filename="App.tsx"
      />
      <p style={{ color: "rgb(var(--speedui-muted))", marginTop: 16 }}>
        That's a complete, accessible, animated login page. No Tailwind setup, no provider,
        no router, no config.
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        What you get with zero props
      </h2>
      <ul
        style={{
          color: "rgb(var(--speedui-muted))",
          paddingLeft: 20,
          fontSize: 15,
          lineHeight: 1.7,
        }}
      >
        <li>Complete UI — no empty shells, no "configure this first"</li>
        <li>Client-side validation — email, password, required fields</li>
        <li>Demo mode — submitting works out of the box (simulated success)</li>
        <li>Accessible — labels, ARIA, keyboard, focus management</li>
        <li>Dark mode — <code>theme="dark"</code> or a <code>ThemeProvider</code></li>
        <li>Motion — entrance animations, press feedback, success checkmark draw</li>
        <li>Responsive — full-viewport layouts, mobile-first</li>
      </ul>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Customization
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Every component supports the same four-layer customization:
      </p>
      <ol
        style={{
          color: "rgb(var(--speedui-muted))",
          paddingLeft: 20,
          fontSize: 15,
          lineHeight: 1.7,
        }}
      >
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Props</strong> — data and behavior
          (title, subtitle, onSubmit, theme, ...)
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Slots</strong> — inject your own
          content (footer, actions, children, ...)
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Theme</strong> — CSS custom
          properties, light/dark presets, per-instance overrides
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Escape hatch</strong> —{" "}
          <code>className</code>, and copy-source from every docs page
        </li>
      </ol>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Browse the docs
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))" }}>
        Use the menu in the top-right to explore. Docs are grouped by tier — <strong>Pages</strong>{" "}
        (complete pages), <strong>Components</strong> (atoms), <strong>Sections</strong>,{" "}
        <strong>Primitives</strong>, and <strong>Theme</strong>.
      </p>

      <div
        style={{
          marginTop: 24,
          padding: "16px 20px",
          background: "rgb(var(--speedui-primary-soft))",
          borderRadius: 8,
          fontSize: 14,
        }}
      >
        <strong style={{ color: "rgb(var(--speedui-primary))" }}>
          Every component's full source is on its docs page.
        </strong>{" "}
        <span style={{ color: "rgb(var(--speedui-fg))" }}>
          Want to own the code? Copy it into your project — either change its imports to{" "}
          <code>speedui-kit</code>, or eject the whole dependency chain.
        </span>
      </div>
    </article>
  );
}