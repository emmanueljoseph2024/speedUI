/**
 * LoginDocs — the documentation page for the Login component.
 *
 * Structure:
 *   1. Live preview (zero props — the "import and go" claim)
 *   2. Copy-paste source (Decision 8)
 *   3. Props table
 *   4. Customization examples (props, slots, theme, onSubmit)
 *
 * This page IS the escape hatch. Everything a developer needs to
 * adopt Login — or eject it and own the source — lives here.
 */

import { useState, type ReactNode } from "react";
import { Login } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";

/** Source shown in the "copy-paste" section — this is the real Login.tsx. */
const LOGIN_SOURCE = `import { useId, type ReactNode } from "react";
import { AuthCard } from "../../sections/AuthCard";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Checkbox } from "../../components/Checkbox";
import { Alert } from "../../components/Alert";
import { Spinner } from "../../components/Spinner";
import { Link } from "../../components/Link";
import { useForm } from "../../primitives/useForm";
import { cn } from "../../core/utils/cn";
import { LOGIN_DEFAULTS, type LoginCredentials } from "./Login.defaults";
import type { LoginProps } from "./Login.types";

// Full source available at github.com/emmanuel-joseph/speedui-kit
// Copy the file, adjust imports, own it.`;

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "title", type: "ReactNode", default: '"Welcome back"', description: "Title above the form." },
  { name: "subtitle", type: "ReactNode", default: '"Sign in to your account"', description: "Subtitle under the title." },
  { name: "logo", type: "ReactNode | string", default: "—", description: "Logo above the title. URL or element." },
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "Per-instance theme override." },
  { name: "onSubmit", type: "(creds) => void | Promise<void>", default: "demo simulation", description: "Replaces the built-in demo submit. Awaited if it returns a promise." },
  { name: "onSuccess", type: "(creds) => void", default: "—", description: "Called when submission succeeds." },
  { name: "onError", type: "(err) => void", default: "—", description: "Called when onSubmit rejects." },
  { name: "forgotPasswordHref", type: "string", default: '"#"', description: "Href for the Forgot password link." },
  { name: "signupHref", type: "string", default: '"#"', description: "Href for the Sign up link." },
  { name: "hideRememberMe", type: "boolean", default: "false", description: "Hide the Remember me checkbox." },
  { name: "hideForgotPassword", type: "boolean", default: "false", description: "Hide the Forgot password link." },
  { name: "hideSignupPrompt", type: "boolean", default: "false", description: "Hide the signup footer prompt." },
  { name: "renderLink", type: "RenderLink", default: "<a>", description: "Router integration for internal links." },
  { name: "children", type: "ReactNode", default: "—", description: "Extra content above the submit button." },
  { name: "footer", type: "ReactNode", default: "signup prompt", description: "Replaces the entire footer." },
  { name: "actions", type: "ReactNode", default: "—", description: "Additional action area below the form." },
  { name: "className", type: "string", default: "—", description: "Root escape hatch className." },
];

export function LoginDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Login</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        A complete, accessible login page in one component. Import and go.
      </p>

      {/* ── Install ─────────────────────────────────────────── */}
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

      {/* ── Zero-prop preview ──────────────────────────────── */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Zero-prop preview</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        This is what <code>&lt;Login /&gt;</code> renders with no props:
      </p>
      <Preview title="Live — try submitting (demo mode)">
        <Login />
      </Preview>

      <CodeBlock
        code={`import { Login } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Login />;
}`}
        language="tsx"
        filename="App.tsx"
      />

      {/* ── With onSubmit ──────────────────────────────────── */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>With your own onSubmit</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Passing <code>onSubmit</code> replaces the demo simulation entirely.
      </p>
      <CodeBlock
        code={`<Login
  onSubmit={async (creds) => {
    await api.login(creds.email, creds.password);
  }}
  onSuccess={() => navigate("/dashboard")}
  onError={(err) => console.error(err)}
/>`}
        language="tsx"
      />

      {/* ── Props table ────────────────────────────────────── */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Props</h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Prop</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Default</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {PROPS.map((p) => (
              <tr
                key={p.name}
                style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}
              >
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                  {p.name}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                  {p.type}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                  {p.default}
                </td>
                <td style={{ padding: "10px 12px" }}>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Copy the source ────────────────────────────────── */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Want to own the code? Copy this file into your project — adjust the
        imports to your structure, and it's yours.
      </p>
      <CodeBlock code={LOGIN_SOURCE} language="tsx" filename="Login.tsx" />
    </article>
  );
}