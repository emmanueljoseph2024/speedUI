import { useState, type ReactNode } from "react";
import { Alert } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import alertSource from "../../../src/components/Alert/Alert.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "variant", type: '"info" | "success" | "warning" | "danger"', default: '"info"', description: "Visual style — uses semantic soft tokens." },
  { name: "title", type: "ReactNode", default: "—", description: "Optional title above the message." },
  { name: "icon", type: "ReactNode", default: "—", description: "Optional leading icon." },
  { name: "onDismiss", type: "() => void", default: "—", description: "When provided, renders a dismiss button." },
  { name: "className", type: "string", default: "—", description: "Escape hatch className." },
];

export function AlertDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Alert</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Inline status message with optional title, icon, and dismiss. Four semantic variants.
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
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 24 }}>
          <Alert variant="info" title="Heads up">
            This is an informational message.
          </Alert>
          <Alert variant="success" title="Success">
            Your changes have been saved.
          </Alert>
          <Alert variant="warning" title="Warning">
            This action can't be undone.
          </Alert>
          <Alert variant="danger" title="Error">
            Something went wrong. Please try again.
          </Alert>
        </div>
      </Preview>
      <CodeBlock
        code={`<Alert variant="info" title="Heads up">
  This is an informational message.
</Alert>
<Alert variant="success" title="Success">
  Your changes have been saved.
</Alert>
<Alert variant="warning" title="Warning">
  This action can't be undone.
</Alert>
<Alert variant="danger" title="Error">
  Something went wrong. Please try again.
</Alert>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        With dismiss
      </h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Alert variant="info" onDismiss={() => console.log("dismissed")}>
            Click the × to dismiss this alert.
          </Alert>
        </div>
      </Preview>
      <CodeBlock
        code={`<Alert variant="info" onDismiss={() => setShow(false)}>
  Click the × to dismiss this alert.
</Alert>`}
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
      <CodeBlock code={alertSource} language="tsx" filename="Alert.tsx" />
    </article>
  );
}