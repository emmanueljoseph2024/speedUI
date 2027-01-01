import { useState, type ReactNode } from "react";
import { Card } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import cardSource from "../../../src/components/Card/Card.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "header", type: "ReactNode", default: "—", description: "Optional header above children." },
  { name: "footer", type: "ReactNode", default: "—", description: "Optional footer below children." },
  { name: "padding", type: '"none" | "sm" | "md" | "lg"', default: '"md"', description: "Padding preset." },
  { name: "elevated", type: "boolean", default: "false", description: "Adds a shadow that lifts on hover." },
  { name: "className", type: "string", default: "—", description: "Escape hatch className." },
];

export function CardDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Card</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        A surface container with optional header and footer slots. Elevated variant gets a
        shadow that lifts on hover.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Basic card</h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Card>
            <p style={{ margin: 0 }}>A simple card with default padding.</p>
          </Card>
        </div>
      </Preview>
      <CodeBlock
        code={`<Card>
  <p>A simple card with default padding.</p>
</Card>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        With header and footer
      </h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Card
            header={<strong>Card title</strong>}
            footer={<span>Footer content</span>}
          >
            <p style={{ margin: 0 }}>Body content goes here.</p>
          </Card>
        </div>
      </Preview>
      <CodeBlock
        code={`<Card
  header={<strong>Card title</strong>}
  footer={<span>Footer content</span>}
>
  <p>Body content goes here.</p>
</Card>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Elevated</h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Card elevated>
            <p style={{ margin: 0 }}>Hover me — the shadow lifts.</p>
          </Card>
        </div>
      </Preview>
      <CodeBlock
        code={`<Card elevated>
  <p>Hover me — the shadow lifts.</p>
</Card>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Padding</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, flexWrap: "wrap" }}>
          <Card padding="sm"><p style={{ margin: 0 }}>sm</p></Card>
          <Card padding="md"><p style={{ margin: 0 }}>md</p></Card>
          <Card padding="lg"><p style={{ margin: 0 }}>lg</p></Card>
        </div>
      </Preview>
      <CodeBlock
        code={`<Card padding="sm">...</Card>
<Card padding="md">...</Card>
<Card padding="lg">...</Card>`}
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
      <CodeBlock code={cardSource} language="tsx" filename="Card.tsx" />
    </article>
  );
}