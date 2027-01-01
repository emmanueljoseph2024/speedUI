import { useState, type ReactNode } from "react";
import { Tooltip, Button } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import tooltipSource from "../../../src/components/Tooltip/Tooltip.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "content", type: "ReactNode", default: "—", description: "Tooltip content shown on hover/focus." },
  { name: "children", type: "ReactNode", default: "—", description: "The trigger element." },
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Which side of the trigger to show on." },
  { name: "delayMs", type: "number", default: "300", description: "Delay in ms before showing." },
  { name: "disabled", type: "boolean", default: "false", description: "Disable the tooltip." },
];

export function TooltipDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Tooltip</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Small floating label shown on hover/focus. Works with any trigger element — buttons,
        icons, links.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Basic usage</h2>
      <Preview>
        <div style={{ padding: 60, display: "flex", gap: 12, justifyContent: "center" }}>
          <Tooltip content="Copy to clipboard">
            <Button variant="secondary">Copy</Button>
          </Tooltip>
        </div>
      </Preview>
      <CodeBlock
        code={`<Tooltip content="Copy to clipboard">
  <Button>Copy</Button>
</Tooltip>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Sides</h2>
      <Preview>
        <div style={{ padding: 80, display: "flex", gap: 48, justifyContent: "center", flexWrap: "wrap" }}>
          <Tooltip content="Top tooltip" side="top">
            <Button variant="secondary">Top</Button>
          </Tooltip>
          <Tooltip content="Right tooltip" side="right">
            <Button variant="secondary">Right</Button>
          </Tooltip>
          <Tooltip content="Bottom tooltip" side="bottom">
            <Button variant="secondary">Bottom</Button>
          </Tooltip>
          <Tooltip content="Left tooltip" side="left">
            <Button variant="secondary">Left</Button>
          </Tooltip>
        </div>
      </Preview>
      <CodeBlock
        code={`<Tooltip content="Top tooltip" side="top"><Button>Top</Button></Tooltip>
<Tooltip content="Right tooltip" side="right"><Button>Right</Button></Tooltip>
<Tooltip content="Bottom tooltip" side="bottom"><Button>Bottom</Button></Tooltip>
<Tooltip content="Left tooltip" side="left"><Button>Left</Button></Tooltip>`}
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
      <CodeBlock code={tooltipSource} language="tsx" filename="Tooltip.tsx" />
    </article>
  );
}