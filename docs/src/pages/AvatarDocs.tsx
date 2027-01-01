import { useState, type ReactNode } from "react";
import { Avatar } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import avatarSource from "../../../src/components/Avatar/Avatar.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "src", type: "string", default: "—", description: "Image URL." },
  { name: "alt", type: "string", default: "—", description: "Alt text — also used to derive initials if fallback is not provided." },
  { name: "fallback", type: "string", default: "—", description: "Fallback text (initials) shown when no image or image fails." },
  { name: "size", type: '"sm" | "md" | "lg" | "xl"', default: '"md"', description: "Size preset." },
  { name: "status", type: '"online" | "offline" | "away"', default: "—", description: "Optional status dot in the corner." },
  { name: "className", type: "string", default: "—", description: "Escape hatch className." },
];

export function AvatarDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Avatar</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        User avatar with image, initials fallback, and optional status dot. Auto-derives initials
        from <code>alt</code> when no <code>fallback</code> is given.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Initials</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, alignItems: "center" }}>
          <Avatar alt="Jane Doe" />
          <Avatar alt="John Smith" />
          <Avatar alt="Madonna" />
          <Avatar fallback="XY" />
        </div>
      </Preview>
      <CodeBlock
        code={`<Avatar alt="Jane Doe" />
<Avatar alt="John Smith" />
<Avatar alt="Madonna" />
<Avatar fallback="XY" />`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>With image</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, alignItems: "center" }}>
          <Avatar
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop"
            alt="Jane Doe"
          />
          <Avatar
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop"
            alt="John Smith"
          />
        </div>
      </Preview>
      <CodeBlock
        code={`<Avatar src="/user.jpg" alt="Jane Doe" />`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Sizes</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, alignItems: "center" }}>
          <Avatar alt="Jane Doe" size="sm" />
          <Avatar alt="Jane Doe" size="md" />
          <Avatar alt="Jane Doe" size="lg" />
          <Avatar alt="Jane Doe" size="xl" />
        </div>
      </Preview>
      <CodeBlock
        code={`<Avatar alt="Jane Doe" size="sm" />
<Avatar alt="Jane Doe" size="md" />
<Avatar alt="Jane Doe" size="lg" />
<Avatar alt="Jane Doe" size="xl" />`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>With status</h2>
      <Preview>
        <div style={{ display: "flex", gap: 12, padding: 24, alignItems: "center" }}>
          <Avatar alt="Jane Doe" status="online" />
          <Avatar alt="John Smith" status="away" />
          <Avatar alt="Madonna" status="offline" />
        </div>
      </Preview>
      <CodeBlock
        code={`<Avatar alt="Jane Doe" status="online" />
<Avatar alt="John Smith" status="away" />
<Avatar alt="Madonna" status="offline" />`}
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
      <CodeBlock code={avatarSource} language="tsx" filename="Avatar.tsx" />
    </article>
  );
}