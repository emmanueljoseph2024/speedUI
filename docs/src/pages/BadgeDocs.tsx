import { useState, type ReactNode } from "react";
import { Badge } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import badgeSource from "../../../src/components/Badge/Badge.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "variant", type: '"default" | "success" | "warning" | "danger" | "neutral"', default: '"default"', description: "Visual style." },
  { name: "size", type: '"sm" | "md"', default: '"md"', description: "Badge size." },
  { name: "dot", type: "boolean", default: "false", description: "Show a small colored dot before the label." },
  { name: "className", type: "string", default: "—", description: "Escape hatch className." },
];

export function BadgeDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Badge</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Small label/pill for status, tags, and counts. Five variants, two sizes, optional dot.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Variants</h2>
      <Preview>
        <div style={{ display: "flex", gap: 8, padding: 24, flexWrap: "wrap" }}>
          <Badge>Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="neutral">Neutral</Badge>
        </div>
      </Preview>
      <CodeBlock
        code={`<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>
<Badge variant="neutral">Neutral</Badge>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>With dot</h2>
      <Preview>
        <div style={{ display: "flex", gap: 8, padding: 24, flexWrap: "wrap" }}>
          <Badge dot>Default</Badge>
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="warning" dot>Pending</Badge>
          <Badge variant="danger" dot>Failed</Badge>
        </div>
      </Preview>
      <CodeBlock
        code={`<Badge variant="success" dot>Active</Badge>
<Badge variant="danger" dot>Failed</Badge>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Sizes</h2>
      <Preview>
        <div style={{ display: "flex", gap: 8, padding: 24, alignItems: "center" }}>
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
        </div>
      </Preview>
      <CodeBlock
        code={`<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>`}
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
        <code>import {"{"} cn {"}"} from "speedui-kit"</code>, or eject the whole chain.
      </p>
      <CodeBlock code={badgeSource} language="tsx" filename="Badge.tsx" />
    </article>
  );
}