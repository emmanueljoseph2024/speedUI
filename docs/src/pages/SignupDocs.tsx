/**
 * SignupDocs — the documentation page for the Signup component.
 *
 * Same structure as LoginDocs:
 *   1. Install snippet
 *   2. Zero-prop preview (live — try submitting)
 *   3. onSubmit example
 *   4. Full props table
 *   5. Copy-source block
 */

import { useState, type ReactNode } from "react";
import { Signup } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
// Real source, inlined at build time via Vite's ?raw import — always
// reflects the current Signup.tsx, never a stale hardcoded copy.
import signupSource from "../../../src/pages/Signup/Signup.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "title", type: "ReactNode", default: '"Create an account"', description: "Title above the form." },
  { name: "subtitle", type: "ReactNode", default: '"Start building with SpeedUI today"', description: "Subtitle under the title." },
  { name: "logo", type: "ReactNode | string", default: "—", description: "Logo above the title. URL or element." },
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "Per-instance theme override." },
  { name: "onSubmit", type: "(creds) => void | Promise<void>", default: "demo simulation", description: "Replaces the built-in demo submit. Awaited if it returns a promise." },
  { name: "onSuccess", type: "(creds) => void", default: "—", description: "Called when submission succeeds." },
  { name: "onError", type: "(err) => void", default: "—", description: "Called when onSubmit rejects." },
  { name: "signinHref", type: "string", default: '"#"', description: "Href for the Sign in link." },
  { name: "hideSigninPrompt", type: "boolean", default: "false", description: "Hide the signin footer prompt." },
  { name: "renderLink", type: "RenderLink", default: "<a>", description: "Router integration for internal links." },
  { name: "children", type: "ReactNode", default: "—", description: "Extra content above the submit button." },
  { name: "footer", type: "ReactNode", default: "signin prompt", description: "Replaces the entire footer." },
  { name: "actions", type: "ReactNode", default: "—", description: "Additional action area below the form." },
  { name: "className", type: "string", default: "—", description: "Root escape hatch className." },
];

export function SignupDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Signup</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        A complete, accessible signup page in one component. Import and go.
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
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Zero-prop preview</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        This is what <code>&lt;Signup /&gt;</code> renders with no props:
      </p>
      <Preview title="Live — try submitting (demo mode)">
        <Signup />
      </Preview>

      <CodeBlock
        code={`import { Signup } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Signup />;
}`}
        language="tsx"
        filename="App.tsx"
      />

      {/* With onSubmit */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>With your own onSubmit</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Passing <code>onSubmit</code> replaces the demo simulation entirely.
      </p>
      <CodeBlock
        code={`<Signup
  onSubmit={async (creds) => {
    await api.register(creds.name, creds.email, creds.password);
  }}
  onSuccess={() => navigate("/welcome")}
  onError={(err) => console.error(err)}
  signinHref="/login"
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
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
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
          <code>Signup.tsx</code>, customizable freely.
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Full eject:</strong>{" "}
          copy the whole dependency chain too (components, sections,
          primitives, core) and adjust every relative path. Complete
          ownership, no dependency on SpeedUI at runtime.
        </li>
      </ul>
      <CodeBlock code={signupSource} language="tsx" filename="Signup.tsx" />
    </article>
  );
}