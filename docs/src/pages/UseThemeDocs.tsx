import { useState, type ReactNode } from "react";
import { useTheme } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import useThemeSource from "../../../src/core/theme/useTheme.ts?raw";

interface ReturnDoc {
  name: string;
  type: string;
  description: string;
}

const RETURNS: ReturnDoc[] = [
  { name: "tokens", type: "ThemeTokens", description: "The full resolved token set in effect for this subtree." },
  { name: "isDark", type: "boolean", description: "True when the dark preset is active." },
  { name: "resolveTheme", type: "(theme?: Theme) => ThemeTokens", description: "Resolve a Theme value into concrete tokens." },
];

function ThemeInspector(): ReactNode {
  const { tokens, isDark } = useTheme();
  return (
    <div style={{ padding: 24 }}>
      <div style={{ fontSize: 14, marginBottom: 8 }}>
        Current theme: <strong>{isDark ? "dark" : "light"}</strong>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div
          style={{
            width: 100,
            height: 60,
            borderRadius: 8,
            background: `rgb(${tokens.primary})`,
            border: "1px solid rgb(var(--speedui-border))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 11,
            fontFamily: "ui-monospace, monospace",
          }}
        >
          primary
        </div>
        <div
          style={{
            width: 100,
            height: 60,
            borderRadius: 8,
            background: `rgb(${tokens.bg})`,
            border: "1px solid rgb(var(--speedui-border))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontFamily: "ui-monospace, monospace",
            color: `rgb(${tokens.fg})`,
          }}
        >
          bg
        </div>
        <div
          style={{
            width: 100,
            height: 60,
            borderRadius: 8,
            background: `rgb(${tokens.surface})`,
            border: "1px solid rgb(var(--speedui-border))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontFamily: "ui-monospace, monospace",
            color: `rgb(${tokens.fg})`,
          }}
        >
          surface
        </div>
      </div>
    </div>
  );
}

export function UseThemeDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>useTheme</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Reads the current theme context. Returns <code>{"{ tokens, isDark, resolveTheme }"}</code>.
        Safe to use outside a ThemeProvider — falls back to light defaults.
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
        A component that reads the tokens from useTheme and renders swatches:
      </p>
      <Preview title="Live — theme inspector">
        <ThemeInspector />
      </Preview>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Basic usage</h2>
      <CodeBlock
        code={`import { useTheme } from "speedui-kit";

function MyComponent() {
  const { tokens, isDark } = useTheme();

  return (
    <div
      style={{
        background: \`rgb(\${tokens.primary})\`,
        color: \`rgb(\${tokens.primaryFg})\`,
      }}
    >
      {isDark ? "Dark" : "Light"} theme
    </div>
  );
}`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Return shape
      </h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Key</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {RETURNS.map((r) => (
              <tr key={r.name} style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                  {r.name}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                  {r.type}
                </td>
                <td style={{ padding: "10px 12px" }}>{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Safe without a provider
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Unlike many context hooks, <code>useTheme()</code> doesn't throw when called outside a
        <code> ThemeProvider</code>. It returns the light defaults — so a component built with it
        never crashes if the consumer forgets to wrap their app.
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <CodeBlock code={useThemeSource} language="tsx" filename="useTheme.ts" />
    </article>
  );
}