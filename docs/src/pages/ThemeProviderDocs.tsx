import { useState, type ReactNode } from "react";
import { ThemeProvider, Button, Card } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import themeProviderSource from "../../../src/core/theme/ThemeProvider.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "The default theme for the subtree." },
  { name: "children", type: "ReactNode", default: "—", description: "Content wrapped by the provider." },
];

export function ThemeProviderDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>ThemeProvider</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        App-wide theme context. Wrap your app once — all SpeedUI components inherit the theme.
        Sets CSS custom properties on a wrapper div and applies the dark class when active.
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
        A Card inside a light ThemeProvider vs. a dark ThemeProvider:
      </p>
      <Preview title="Live — light provider vs dark provider">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <ThemeProvider theme="light">
            <div style={{ padding: 24 }}>
              <Card>
                <p style={{ margin: 0 }}>Light provider</p>
                <Button style={{ marginTop: 12 }}>Primary</Button>
              </Card>
            </div>
          </ThemeProvider>
          <ThemeProvider theme="dark">
            <div style={{ padding: 24 }}>
              <Card>
                <p style={{ margin: 0 }}>Dark provider</p>
                <Button style={{ marginTop: 12 }}>Primary</Button>
              </Card>
            </div>
          </ThemeProvider>
        </div>
      </Preview>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Basic usage</h2>
      <CodeBlock
        code={`import { ThemeProvider } from "speedui-kit";

export default function App() {
  return (
    <ThemeProvider theme="dark">
      <YourApp />
    </ThemeProvider>
  );
}`}
        language="tsx"
        filename="App.tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Token overrides
      </h2>
      <CodeBlock
        code={`<ThemeProvider
  theme={{
    primary: "139 92 246",   // purple
    radius: "0.25rem",        // tighter corners
  }}
>
  <YourApp />
</ThemeProvider>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Nested providers
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        A nested provider overrides the theme for its subtree only.
      </p>
      <CodeBlock
        code={`<ThemeProvider theme="light">
  <MainContent />
  <ThemeProvider theme="dark">
    <DarkSectionOnly />
  </ThemeProvider>
</ThemeProvider>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Without a provider
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        SpeedUI components work without any provider — <code>useTheme()</code> returns light
        defaults when no provider is present. Wrapping is for app-wide control, not a
        requirement.
      </p>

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
        The provider is small — a React context + a wrapper div with the token styles.
      </p>
      <CodeBlock code={themeProviderSource} language="tsx" filename="ThemeProvider.tsx" />
    </article>
  );
}