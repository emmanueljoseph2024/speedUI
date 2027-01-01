import { useState, type ReactNode } from "react";
import { Button } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import buttonSource from "../../../src/components/Button/Button.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "variant", type: '"primary" | "secondary" | "ghost" | "danger"', default: '"primary"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Size preset." },
  { name: "loading", type: "boolean", default: "false", description: "Show a loading spinner and disable the button." },
  { name: "leftIcon", type: "ReactNode", default: "—", description: "Icon rendered before the label." },
  { name: "rightIcon", type: "ReactNode", default: "—", description: "Icon rendered after the label." },
  { name: "fullWidth", type: "boolean", default: "false", description: "Full-width button." },
  { name: "disabled", type: "boolean", default: "false", description: "Native disabled state." },
  { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Native button type." },
  { name: "className", type: "string", default: "—", description: "Escape hatch className." },
];

export function ButtonDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Button</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        The primary interactive atom. Variants, sizes, loading state, icons.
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
        <div style={{ display: "flex", gap: 12, padding: 24, flexWrap: "wrap" }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </Preview>
      <CodeBlock
        code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Sizes</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, alignItems: "center", flexWrap: "wrap" }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Preview>
      <CodeBlock
        code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Loading</h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Button loading>Signing in…</Button>
        </div>
      </Preview>
      <CodeBlock
        code={`<Button loading>Signing in…</Button>`}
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
      <CodeBlock code={buttonSource} language="tsx" filename="Button.tsx" />
    </article>
  );
}