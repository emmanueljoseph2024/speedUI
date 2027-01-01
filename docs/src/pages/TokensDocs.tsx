import { useState, type ReactNode } from "react";
import { lightTokens, darkTokens } from "speedui-kit";
import { CodeBlock } from "../components/CodeBlock";

interface TokenRow {
  key: keyof typeof lightTokens;
  cssVar: string;
  category: string;
  description: string;
}

const TOKENS: TokenRow[] = [
  // Brand
  { key: "primary", cssVar: "--speedui-primary", category: "Brand", description: "Primary brand color — buttons, focus rings, links." },
  { key: "primaryHover", cssVar: "--speedui-primary-hover", category: "Brand", description: "Hover state for primary." },
  { key: "primarySoft", cssVar: "--speedui-primary-soft", category: "Brand", description: "Soft tint — active nav backgrounds, highlights." },
  { key: "primaryFg", cssVar: "--speedui-primary-fg", category: "Brand", description: "Text on primary backgrounds." },
  // Neutrals
  { key: "bg", cssVar: "--speedui-bg", category: "Neutrals", description: "Page/card background." },
  { key: "surface", cssVar: "--speedui-surface", category: "Neutrals", description: "Secondary surface — page background when cards sit on top." },
  { key: "surfaceMuted", cssVar: "--speedui-surface-muted", category: "Neutrals", description: "Tertiary surface — hover states, table headers." },
  { key: "border", cssVar: "--speedui-border", category: "Neutrals", description: "Default border color." },
  { key: "borderStrong", cssVar: "--speedui-border-strong", category: "Neutrals", description: "Emphasized border — hover." },
  { key: "fg", cssVar: "--speedui-fg", category: "Neutrals", description: "Primary text color." },
  { key: "muted", cssVar: "--speedui-muted", category: "Neutrals", description: "Secondary text — labels, subtitles." },
  { key: "subtle", cssVar: "--speedui-subtle", category: "Neutrals", description: "Tertiary text — metadata, timestamps." },
  // Semantic
  { key: "success", cssVar: "--speedui-success", category: "Semantic", description: "Success — positive metrics, confirmations." },
  { key: "successSoft", cssVar: "--speedui-success-soft", category: "Semantic", description: "Success soft background." },
  { key: "warning", cssVar: "--speedui-warning", category: "Semantic", description: "Warning — cautions, alerts." },
  { key: "warningSoft", cssVar: "--speedui-warning-soft", category: "Semantic", description: "Warning soft background." },
  { key: "danger", cssVar: "--speedui-danger", category: "Semantic", description: "Danger — errors, destructive actions." },
  { key: "dangerSoft", cssVar: "--speedui-danger-soft", category: "Semantic", description: "Danger soft background." },
  { key: "dangerFg", cssVar: "--speedui-danger-fg", category: "Semantic", description: "Text on danger backgrounds." },
  { key: "info", cssVar: "--speedui-info", category: "Semantic", description: "Info — informational callouts." },
  // Shape
  { key: "radiusSm", cssVar: "--speedui-radius-sm", category: "Shape", description: "Small radius — checkboxes, badges." },
  { key: "radius", cssVar: "--speedui-radius", category: "Shape", description: "Default radius — buttons, inputs, cards." },
  { key: "radiusLg", cssVar: "--speedui-radius-lg", category: "Shape", description: "Large radius — modals, large cards." },
  { key: "radiusFull", cssVar: "--speedui-radius-full", category: "Shape", description: "Pill radius — avatars, badges." },
  // Typography
  { key: "font", cssVar: "--speedui-font", category: "Typography", description: "Sans font stack." },
  { key: "fontMono", cssVar: "--speedui-font-mono", category: "Typography", description: "Mono font stack." },
  // Motion
  { key: "durationFast", cssVar: "--speedui-duration-fast", category: "Motion", description: "Fast duration — hover/focus." },
  { key: "durationBase", cssVar: "--speedui-duration-base", category: "Motion", description: "Base duration — most interactions." },
  { key: "durationSlow", cssVar: "--speedui-duration-slow", category: "Motion", description: "Slow duration — entrances." },
  { key: "durationSlower", cssVar: "--speedui-duration-slower", category: "Motion", description: "Slower duration — page transitions." },
  { key: "easeOut", cssVar: "--speedui-ease-out", category: "Motion", description: "Ease-out — entrances (the modern default)." },
  { key: "easeIn", cssVar: "--speedui-ease-in", category: "Motion", description: "Ease-in — exits." },
  { key: "easeInOut", cssVar: "--speedui-ease-in-out", category: "Motion", description: "Ease-in-out — symmetric." },
  { key: "easeSpring", cssVar: "--speedui-ease-spring", category: "Motion", description: "Spring — pop animations." },
];

/** Render a color swatch for RGB-valued tokens. */
function Swatch({ value }: { value: string }): ReactNode {
  // RGB triplet format (e.g. "99 102 241") — render a filled swatch
  if (/^\d+\s+\d+\s+\d+$/.test(value)) {
    return (
      <span
        style={{
          display: "inline-block",
          width: 20,
          height: 20,
          borderRadius: 4,
          background: `rgb(${value})`,
          border: "1px solid rgb(var(--speedui-border))",
          verticalAlign: "middle",
          marginRight: 8,
        }}
      />
    );
  }
  // Non-color value — show as monospace text
  return (
    <span
      style={{
        fontFamily: "ui-monospace, monospace",
        fontSize: 12,
        color: "rgb(var(--speedui-muted))",
      }}
    >
      {value}
    </span>
  );
}

export function TokensDocs(): ReactNode {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const tokens = mode === "light" ? lightTokens : darkTokens;

  const categories = Array.from(new Set(TOKENS.map((t) => t.category)));

  return (
    <article style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Tokens</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        The complete design token reference. Every token is a CSS custom property —{" "}
        <code>--speedui-*</code> — with matching TypeScript constants exported as{" "}
        <code>lightTokens</code> and <code>darkTokens</code>.
      </p>

      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <strong style={{ fontSize: 14 }}>Show tokens for:</strong>
        <button
          type="button"
          onClick={() => setMode("light")}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "1px solid rgb(var(--speedui-border))",
            background:
              mode === "light"
                ? "rgb(var(--speedui-primary))"
                : "rgb(var(--speedui-bg))",
            color:
              mode === "light"
                ? "white"
                : "rgb(var(--speedui-fg))",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Light
        </button>
        <button
          type="button"
          onClick={() => setMode("dark")}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "1px solid rgb(var(--speedui-border))",
            background:
              mode === "dark"
                ? "rgb(var(--speedui-primary))"
                : "rgb(var(--speedui-bg))",
            color:
              mode === "dark"
                ? "white"
                : "rgb(var(--speedui-fg))",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Dark
        </button>
      </div>

      {categories.map((category) => (
        <section key={category} style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            {category}
          </h2>
          <div style={{ overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
                  <th style={{ textAlign: "left", padding: "8px 12px", fontWeight: 600 }}>Token</th>
                  <th style={{ textAlign: "left", padding: "8px 12px", fontWeight: 600 }}>CSS variable</th>
                  <th style={{ textAlign: "left", padding: "8px 12px", fontWeight: 600 }}>Value</th>
                  <th style={{ textAlign: "left", padding: "8px 12px", fontWeight: 600 }}>Description</th>
                </tr>
              </thead>
              <tbody>
                {TOKENS.filter((t) => t.category === category).map((t) => (
                  <tr
                    key={t.key}
                    style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}
                  >
                    <td
                      style={{
                        padding: "8px 12px",
                        fontFamily: "ui-monospace, monospace",
                        fontSize: 13,
                      }}
                    >
                      {t.key}
                    </td>
                    <td
                      style={{
                        padding: "8px 12px",
                        fontFamily: "ui-monospace, monospace",
                        fontSize: 13,
                        color: "rgb(var(--speedui-muted))",
                      }}
                    >
                      {t.cssVar}
                    </td>
                    <td style={{ padding: "8px 12px" }}>
                      <Swatch value={tokens[t.key]} />
                    </td>
                    <td style={{ padding: "8px 12px" }}>{t.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 48 }}>
        Using tokens in your code
      </h2>
      <CodeBlock
        code={`// Via CSS (any stylesheet):
background: rgb(var(--speedui-primary));
color: rgb(var(--speedui-fg));
border-radius: var(--speedui-radius);

// Via the theme hook:
import { useTheme } from "speedui-kit";

const { tokens } = useTheme();
<div style={{ background: \`rgb(\${tokens.primary})\` }} />`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        The token type
      </h2>
      <CodeBlock
        code={`import type { ThemeTokens } from "speedui-kit";

// Every key is available as a typed string:
type Primary = ThemeTokens["primary"];   // string (RGB triplet like "99 102 241")
type Radius  = ThemeTokens["radius"];    // string (e.g. "0.5rem")`}
        language="tsx"
      />
    </article>
  );
}