import { useState, type ReactNode } from "react";
import { Table } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import tableSource from "../../../src/components/Table/Table.tsx?raw";

interface Row {
  id: number;
  name: string;
  email: string;
  role: string;
}

const COLUMNS = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "role", header: "Role" },
];

const ROWS: Row[] = [
  { id: 1, name: "Jane Doe", email: "jane@example.com", role: "Admin" },
  { id: 2, name: "John Smith", email: "john@example.com", role: "Editor" },
  { id: 3, name: "Madonna", email: "madonna@example.com", role: "Viewer" },
];

export function TableDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Table</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Data-driven table with column definitions and row data. Semantic HTML, horizontal
        scroll on overflow, empty state, custom cell rendering.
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
          <Table columns={COLUMNS} rows={ROWS} caption="Users" />
        </div>
      </Preview>
      <CodeBlock
        code={`const COLUMNS = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "role", header: "Role" },
];

const ROWS = [
  { id: 1, name: "Jane Doe", email: "jane@example.com", role: "Admin" },
  { id: 2, name: "John Smith", email: "john@example.com", role: "Editor" },
];

<Table columns={COLUMNS} rows={ROWS} caption="Users" />`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Custom cell rendering
      </h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Table
            columns={[
              { key: "name", header: "Name" },
              {
                key: "email",
                header: "Email",
                render: (value) => (
                  <a
                    href={`mailto:${value}`}
                    style={{ color: "rgb(var(--speedui-primary))" }}
                  >
                    {String(value)}
                  </a>
                ),
              },
            ]}
            rows={ROWS}
          />
        </div>
      </Preview>
      <CodeBlock
        code={`const columns = [
  { key: "name", header: "Name" },
  {
    key: "email",
    header: "Email",
    render: (value) => <a href={\`mailto:\${value}\`}>{value}</a>,
  },
];`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Empty state</h2>
      <Preview>
        <div style={{ padding: 24 }}>
          <Table columns={COLUMNS} rows={[]} emptyMessage="No users yet" />
        </div>
      </Preview>
      <CodeBlock
        code={`<Table columns={COLUMNS} rows={[]} emptyMessage="No users yet" />`}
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
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>columns</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>TableColumn[]</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>—</td>
              <td style={{ padding: "10px 12px" }}>Column definitions — key, header, optional render/align/width</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>rows</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>T[]</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>—</td>
              <td style={{ padding: "10px 12px" }}>Row data — each row is an object with fields matching column keys</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>getRowKey</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>(row, index) =&gt; string | number</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>row.id</td>
              <td style={{ padding: "10px 12px" }}>Derive a stable row key</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>emptyMessage</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>ReactNode</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>"No data"</td>
              <td style={{ padding: "10px 12px" }}>Message shown when rows is empty</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>caption</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>ReactNode</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>—</td>
              <td style={{ padding: "10px 12px" }}>Optional caption above the table</td>
            </tr>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>actions</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>ReactNode</td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>—</td>
              <td style={{ padding: "10px 12px" }}>Content shown right of the caption (e.g. a "New" button)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        The Table is ~120 lines — semantic HTML + column mapping + empty state.
      </p>
      <CodeBlock code={tableSource} language="tsx" filename="Table.tsx" />
    </article>
  );
}