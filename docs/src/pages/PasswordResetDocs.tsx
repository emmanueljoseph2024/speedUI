/**
 * PasswordResetDocs — the documentation page for the PasswordReset component.
 *
 * Same structure as LoginDocs / SignupDocs:
 *   1. Install snippet
 *   2. Zero-prop preview (live — try both steps in demo mode)
 *   3. onSubmit examples (both steps)
 *   4. Full props table
 *   5. Copy-source block (via ?raw import — always the real source)
 */

import { useState, type ReactNode } from "react";
import { PasswordReset } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
// Real source, inlined at build time via Vite's ?raw import — always
// reflects the current PasswordReset.tsx, never a stale hardcoded copy.
import passwordResetSource from "../../../src/pages/PasswordReset/PasswordReset.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "Per-instance theme override." },
  { name: "logo", type: "ReactNode | string", default: "—", description: "Logo above the title. URL or element." },
  { name: "onRequestReset", type: "(req) => void | Promise<void>", default: "demo simulation", description: "Step 1 — user submits their email. Replaces the demo simulation." },
  { name: "onResetPassword", type: "(req) => void | Promise<void>", default: "demo simulation", description: "Step 2 — user submits their new password. Replaces the demo simulation." },
  { name: "onSuccess", type: "() => void", default: "—", description: "Called when either step completes." },
  { name: "onError", type: "(err) => void", default: "—", description: "Called when either step rejects." },
  { name: "signinHref", type: "string", default: '"#"', description: "Href for the Sign in link on step 1." },
  { name: "signinDoneHref", type: "string", default: '"#"', description: "Href for the Back to sign in link on step 2's success state." },
  { name: "hideSigninPrompt", type: "boolean", default: "false", description: "Hide the signin footer prompt on step 1." },
  { name: "renderLink", type: "RenderLink", default: "<a>", description: "Router integration for internal links." },
  { name: "className", type: "string", default: "—", description: "Root escape hatch className." },
];

export function PasswordResetDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>
        PasswordReset
      </h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        A complete, accessible two-step password reset flow in one component.
      </p>

      {/* Install */}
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

      {/* Zero-prop preview */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Zero-prop preview
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        This is what <code>&lt;PasswordReset /&gt;</code> renders with no props —
        a two-step flow:
      </p>
      <Preview title="Live — try both steps (demo mode)">
        <PasswordReset />
      </Preview>

      <CodeBlock
        code={`import { PasswordReset } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <PasswordReset />;
}`}
        language="tsx"
        filename="App.tsx"
      />

      {/* With onSubmit */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        With your own handlers
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Two handlers — one for each step. Passing them replaces the demo
        simulation entirely.
      </p>
      <CodeBlock
        code={`<PasswordReset
  onRequestReset={async ({ email }) => {
    await api.sendResetLink(email);
  }}
  onResetPassword={async ({ newPassword }) => {
    await api.resetPassword(newPassword);
  }}
  onSuccess={() => navigate("/login")}
  onError={(err) => console.error(err)}
  signinHref="/login"
  signinDoneHref="/login"
/>`}
        language="tsx"
      />

      {/* Props table */}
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

      {/* Copy the source */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Copy the source
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Want to own the code? Copy this file into your project. The imports
        inside point at SpeedUI's internals — you have two options:
      </p>
      <ul
        style={{
          color: "rgb(var(--speedui-muted))",
          marginBottom: 16,
          paddingLeft: 20,
          fontSize: 14,
        }}
      >
        <li style={{ marginBottom: 8 }}>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Keep using the library:</strong>{" "}
          replace the relative imports (<code>../../components/...</code>,{" "}
          <code>../../core/...</code>) with{" "}
          <code>import {"{"} ... {"}"} from "speedui-kit"</code>. Every piece
          the file needs — <code>AuthCard</code>, <code>Button</code>,{" "}
          <code>Input</code>, <code>useForm</code>, <code>cn</code>, and so on —
          is a public export. The copied file becomes your own{" "}
          <code>PasswordReset.tsx</code>, customizable freely.
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Full eject:</strong>{" "}
          copy the whole dependency chain too (components, sections,
          primitives, core) and adjust every relative path. Complete
          ownership, no dependency on SpeedUI at runtime.
        </li>
      </ul>
      <CodeBlock
        code={passwordResetSource}
        language="tsx"
        filename="PasswordReset.tsx"
      />
    </article>
  );
}