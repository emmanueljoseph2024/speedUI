import { useState, type ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import tabsSource from "../../../src/components/Tabs/Tabs.tsx?raw";

export function TabsDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Tabs</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Accessible tabs — arrow-key navigation, ARIA roles, controlled or uncontrolled.
        Composed API: <code>Tabs</code> → <code>TabsList</code> → <code>TabsTrigger</code> /{" "}
        <code>TabsContent</code>.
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
        <div style={{ padding: 24 }}>
          <Tabs defaultValue="overview">
            <TabsList aria-label="Section">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p style={{ margin: 0 }}>Overview content — key metrics and a quick summary.</p>
            </TabsContent>
            <TabsContent value="activity">
              <p style={{ margin: 0 }}>Activity content — recent events.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p style={{ margin: 0 }}>Settings content — preferences.</p>
            </TabsContent>
          </Tabs>
        </div>
      </Preview>
      <CodeBlock
        code={`<Tabs defaultValue="overview">
  <TabsList aria-label="Section">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview content</TabsContent>
  <TabsContent value="activity">Activity content</TabsContent>
  <TabsContent value="settings">Settings content</TabsContent>
</Tabs>`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Controlled</h2>
      <CodeBlock
        code={`const [tab, setTab] = useState("overview");

<Tabs value={tab} onValueChange={setTab}>
  {/* ... */}
</Tabs>`}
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
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Tabs</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>value</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>string</td>
              <td style={{ padding: "10px 12px" }}>Controlled active tab</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Tabs</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>defaultValue</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>string</td>
              <td style={{ padding: "10px 12px" }}>Uncontrolled initial tab</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>Tabs</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>onValueChange</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>(value) =&gt; void</td>
              <td style={{ padding: "10px 12px" }}>Called when the active tab changes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>TabsTrigger</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>value</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>string</td>
              <td style={{ padding: "10px 12px" }}>Tab value (matched by TabsContent)</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontWeight: 500 }}>TabsContent</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>value</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>string</td>
              <td style={{ padding: "10px 12px" }}>Content shown when matching tab is active</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        The whole Tabs primitive is ~150 lines — a context provider + 3 component shells.
      </p>
      <CodeBlock code={tabsSource} language="tsx" filename="Tabs.tsx" />
    </article>
  );
}