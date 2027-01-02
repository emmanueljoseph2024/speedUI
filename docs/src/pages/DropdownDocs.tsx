import { useState, type ReactNode } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  Button,
} from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import dropdownSource from "../../../src/components/Dropdown/Dropdown.tsx?raw";

export function DropdownDocs(): ReactNode {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Dropdown</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Accessible dropdown menu. Closes on item select, Escape, and outside click.
        Arrow keys navigate items, Enter selects.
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Live example</h2>
      <Preview>
        <div style={{ padding: 80, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
          <Dropdown>
            <DropdownTrigger>Options</DropdownTrigger>
            <DropdownContent>
              <DropdownItem onSelect={() => setLastAction("Edit selected")}>Edit</DropdownItem>
              <DropdownItem onSelect={() => setLastAction("Duplicate selected")}>Duplicate</DropdownItem>
              <DropdownItem onSelect={() => setLastAction("Delete selected")}>Delete</DropdownItem>
            </DropdownContent>
          </Dropdown>
          {lastAction && (
            <p style={{ fontSize: 13, color: "rgb(var(--speedui-muted))", margin: 0 }}>
              {lastAction}
            </p>
          )}
        </div>
      </Preview>
      <CodeBlock
        code={`<Dropdown>
  <DropdownTrigger>Options</DropdownTrigger>
  <DropdownContent>
    <DropdownItem onSelect={() => edit()}>Edit</DropdownItem>
    <DropdownItem onSelect={() => duplicate()}>Duplicate</DropdownItem>
    <DropdownItem onSelect={() => remove()}>Delete</DropdownItem>
  </DropdownContent>
</Dropdown>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Align end</h2>
      <Preview>
        <div style={{ padding: 80, display: "flex", justifyContent: "flex-end" }}>
          <Dropdown>
            <DropdownTrigger>Align end</DropdownTrigger>
            <DropdownContent align="end">
              <DropdownItem>Profile</DropdownItem>
              <DropdownItem>Settings</DropdownItem>
              <DropdownItem>Sign out</DropdownItem>
            </DropdownContent>
          </Dropdown>
        </div>
      </Preview>
      <CodeBlock
        code={`<DropdownContent align="end">
  {/* items */}
</DropdownContent>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Props</h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Component</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Prop</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Dropdown</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>open</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>boolean</td>
              <td style={{ padding: "10px 12px" }}>Controlled open state</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Dropdown</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>defaultOpen</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>boolean</td>
              <td style={{ padding: "10px 12px" }}>Uncontrolled initial open state</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Dropdown</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>onOpenChange</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>(open) =&gt; void</td>
              <td style={{ padding: "10px 12px" }}>Called when open state changes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>DropdownContent</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>align</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>start | end</td>
              <td style={{ padding: "10px 12px" }}>Horizontal alignment of the menu</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>DropdownItem</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>onSelect</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>() =&gt; void</td>
              <td style={{ padding: "10px 12px" }}>Called when the item is selected</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <CodeBlock code={dropdownSource} language="tsx" filename="Dropdown.tsx" />
    </article>
  );
}