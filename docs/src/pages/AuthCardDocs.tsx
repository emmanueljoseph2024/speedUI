import { useState, type ReactNode } from "react";
import { AuthCard } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import authCardSource from "../../../src/sections/AuthCard/AuthCard.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "title", type: "ReactNode", default: "—", description: "Card title (h1 by default)." },
  { name: "subtitle", type: "ReactNode", default: "—", description: "Subtitle under the title." },
  { name: "logo", type: "ReactNode | string", default: "—", description: "Logo above the title. URL or element." },
  { name: "header", type: "ReactNode", default: "—", description: "Custom header — replaces title/subtitle/logo entirely." },
  { name: "footer", type: "ReactNode", default: "—", description: "Footer content below the form." },
  { name: "actions", type: "ReactNode", default: "—", description: "Extra actions below the form, above the footer." },
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "Per-instance theme override." },
  { name: "titleLevel", type: "1 | 2 | 3", default: "1", description: "Semantic heading level for the title." },
  { name: "className", type: "string", default: "—", description: "Root escape hatch className." },
];

export function AuthCardDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>AuthCard</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        The shared shell for authentication pages — full-viewport wrapper + centered card.
        Composed internally by Login, Signup, and PasswordReset. Use it directly when building
        your own auth page.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Live preview</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        AuthCard owns the shell — you provide the form inside via children.
      </p>
      <Preview title="Live — the shell with placeholder content">
        <AuthCard
          title="Welcome"
          subtitle="This is your form shell"
          footer={<span>Footer slot — e.g. a signup link</span>}
        >
          <div
            style={{
              padding: "24px 16px",
              border: "1px dashed rgb(var(--speedui-border))",
              borderRadius: 8,
              textAlign: "center",
              color: "rgb(var(--speedui-muted))",
              fontSize: 14,
            }}
          >
            Your form goes here (via children)
          </div>
        </AuthCard>
      </Preview>
      <CodeBlock
        code={`import { AuthCard } from "speedui-kit";

<AuthCard
  title="Welcome"
  subtitle="This is your form shell"
  footer={<span>Footer slot</span>}
>
  <MyForm />
</AuthCard>`}
        language="tsx"
        filename="App.tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Composed by the auth pages
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Login, Signup, and PasswordReset all compose AuthCard internally. You get the same shell
        for free when you use those pages.
      </p>
      <CodeBlock
        code={`// Login.tsx (simplified)
<AuthCard title={title} subtitle={subtitle} footer={signupLink}>
  <form onSubmit={form.handleSubmit}>
    {/* email + password fields */}
  </form>
</AuthCard>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Building a custom auth page
      </h2>
      <CodeBlock
        code={`function MyLoginPage() {
  const [email, setEmail] = useState("");

  return (
    <AuthCard
      title="Sign in to Acme"
      subtitle="Enter your email to continue"
      theme="dark"
      footer={
        <span>
          No account?{" "}
          <a href="/signup">Sign up</a>
        </span>
      }
    >
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <button type="submit">Continue</button>
      </form>
    </AuthCard>
  );
}`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Props</h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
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
              <tr key={p.name} style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Want to own the code? Copy this file into your project. The imports inside point at
        SpeedUI's internals — either replace them with{" "}
        <code>import {"{"} cn, tokensToStyle {"}"} from "speedui-kit"</code>, or eject the whole
        chain.
      </p>
      <CodeBlock code={authCardSource} language="tsx" filename="AuthCard.tsx" />
    </article>
  );
}