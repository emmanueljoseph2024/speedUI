/**
 * DashboardDocs — the documentation page for the Dashboard component.
 *
 * Same structure as LoginDocs / SignupDocs / PasswordResetDocs:
 *   1. Install snippet
 *   2. Zero-prop preview (live — a complete dashboard)
 *   3. Customization examples (props, slots, dark mode)
 *   4. Full props table
 *   5. Copy-source block (via ?raw import — always the real source)
 */

import { useState, type ReactNode } from "react";
import { Dashboard } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
// Real source, inlined at build time via Vite's ?raw import.
import dashboardSource from "../../../src/pages/Dashboard/Dashboard.tsx?raw";

interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

const PROPS: PropDoc[] = [
  { name: "title", type: "ReactNode", default: '"Dashboard"', description: "Page title in the top bar." },
  { name: "subtitle", type: "ReactNode", default: '"Welcome back — here\'s what\'s happening today."', description: "Subtitle under the title." },
  { name: "theme", type: '"light" | "dark" | Partial<ThemeTokens>', default: '"light"', description: "Per-instance theme override." },
  { name: "className", type: "string", default: "—", description: "Root escape hatch className." },
  { name: "navItems", type: "DashboardNavItem[]", default: "4 default items", description: "Sidebar navigation items." },
  { name: "activeNavId", type: "string", default: "—", description: "Which nav item is highlighted (active)." },
  { name: "onNavClick", type: "(id: string) => void", default: "—", description: "Called when a nav item is clicked." },
  { name: "stats", type: "DashboardStat[]", default: "4 default stat cards", description: "Stat grid items." },
  { name: "activity", type: "DashboardActivity[]", default: "4 default items", description: "Recent-activity feed items." },
  { name: "userName", type: "string", default: '"Jane Doe"', description: "User name shown in the avatar tooltip." },
  { name: "userInitials", type: "string", default: '"JD"', description: "Initials shown in the avatar circle." },
  { name: "renderLink", type: "RenderLink", default: "<a>", description: "Router integration for nav links that have href." },
  { name: "children", type: "ReactNode", default: "—", description: "Extra content in the main region (after the activity card)." },
  { name: "topBarActions", type: "ReactNode", default: "—", description: "Top-bar right-side slot (e.g. a 'New project' button)." },
  { name: "sidebarFooter", type: "ReactNode", default: "—", description: "Sidebar bottom slot (e.g. a 'Help' link)." },
];

export function DashboardDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>
        Dashboard
      </h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        A complete dashboard layout — sidebar, top bar, stats, and activity feed — in one component.
      </p>

      {/* Install */}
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

      {/* Zero-prop preview */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Zero-prop preview
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        This is what <code>&lt;Dashboard /&gt;</code> renders with no props:
      </p>
      <Preview title="Live — complete dashboard with default data">
        <Dashboard />
      </Preview>

      <CodeBlock
        code={`import { Dashboard } from "speedui-kit";
import "speedui-kit/styles.css";

export default function App() {
  return <Dashboard />;
}`}
        language="tsx"
        filename="App.tsx"
      />

      {/* Customization */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Customize with your own data
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Every piece — nav items, stats, activity, user info — is overridable.
      </p>
      <CodeBlock
        code={`<Dashboard
  title="Acme Console"
  subtitle="You're on the Pro plan"
  userName="Adam Smith"
  userInitials="AS"
  navItems={[
    { id: "overview", label: "Overview", href: "/overview" },
    { id: "billing", label: "Billing", href: "/billing" },
  ]}
  activeNavId="overview"
  onNavClick={(id) => navigate(\`/\${id}\`)}
  stats={[
    { id: "mrr", label: "MRR", value: "$12,840", delta: "+15.2%", deltaDirection: "up" },
    { id: "churn", label: "Churn", value: "2.1%", delta: "-0.4%", deltaDirection: "up" },
  ]}
  activity={[
    { id: "a1", description: "New subscription: Acme Corp", timestamp: "5 min ago" },
  ]}
/>`}
        language="tsx"
      />

      {/* Slots */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Add your own content
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Three slots let you inject anything — a new-project button in the top bar, a help link in
        the sidebar, or a full section in the main content area.
      </p>
      <CodeBlock
        code={`<Dashboard
  topBarActions={
    <button onClick={createProject}>New project</button>
  }
  sidebarFooter={
    <a href="/help">Get help</a>
  }
>
  <div>
    {/* Your own table, chart, form — anything */}
    <MyCharts />
  </div>
</Dashboard>`}
        language="tsx"
      />

      {/* Dark mode */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Dark mode
      </h2>
      <CodeBlock
        code={`<Dashboard theme="dark" />`}
        language="tsx"
      />

      {/* Props table */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Props</h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 14,
          }}
        >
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
              <tr
                key={p.name}
                style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}
              >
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

      {/* Copy the source */}
      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Copy the source
      </h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        Want to own the code? Copy this file into your project. The imports
        inside point at SpeedUI's internals — you have two options:
      </p>
      <ul
        style={{
          color: "rgb(var(--speedui-muted))",
          marginBottom: 16,
          paddingLeft: 20,
          fontSize: 14,
        }}
      >
        <li style={{ marginBottom: 8 }}>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Keep using the library:</strong>{" "}
          replace the relative imports (<code>../../components/...</code>,{" "}
          <code>../../core/...</code>) with{" "}
          <code>import {"{"} ... {"}"} from "speedui-kit"</code>. The copied
          file becomes your own <code>Dashboard.tsx</code>, customizable freely.
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Full eject:</strong>{" "}
          copy the whole dependency chain too (components, core) and adjust every
          relative path.
        </li>
      </ul>
      <CodeBlock code={dashboardSource} language="tsx" filename="Dashboard.tsx" />
    </article>
  );
}