import { useState, type ReactNode } from "react";
import { cn } from "speedui-kit";
import { CodeBlock } from "../components/CodeBlock";
import cnSource from "../../../src/core/utils/cn.ts?raw";

export function CnDocs(): ReactNode {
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

  // Live demo — show cn resolving a real conflict
  const merged = cn("px-4 py-2", "px-6", "text-fg");

  return (
    <article style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>cn</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        Class-merge utility. Combines <code>clsx</code> (conditional classes) with{" "}
        <code>tailwind-merge</code> (resolves Tailwind class conflicts — the last one wins).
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

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>What it does</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        SpeedUI components accept a <code>className</code> prop. <code>cn</code> is how they
        merge your class with the internal ones — without duplication, without conflicts.
      </p>
      <ul
        style={{
          color: "rgb(var(--speedui-muted))",
          paddingLeft: 20,
          fontSize: 15,
          lineHeight: 1.7,
          marginBottom: 24,
        }}
      >
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Conditional classes</strong> —{" "}
          <code>clsx</code> handles <code>{"condition && \"class\""}</code>, arrays, objects
        </li>
        <li>
          <strong style={{ color: "rgb(var(--speedui-fg))" }}>Conflict resolution</strong> —{" "}
          <code>tailwind-merge</code> resolves when two classes target the same property
          (e.g. <code>px-4</code> vs <code>px-6</code>)
        </li>
      </ul>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Live example</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        This call:
      </p>
      <CodeBlock
        code={`cn("px-4 py-2", "px-6", "text-fg")`}
        language="tsx"
      />
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        returns:
      </p>
      <div
        style={{
          background: "rgb(var(--speedui-surface))",
          border: "1px solid rgb(var(--speedui-border))",
          borderRadius: 8,
          padding: "10px 14px",
          fontFamily: "ui-monospace, monospace",
          fontSize: 13,
          color: "rgb(var(--speedui-fg))",
          marginBottom: 16,
        }}
      >
        {JSON.stringify(merged)}
      </div>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 14 }}>
        <code>px-4</code> from the first arg is dropped — <code>px-6</code> from the second arg
        wins (last one wins). <code>py-2</code> and <code>text-fg</code> are preserved.
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Common patterns</h2>
      <CodeBlock
        code={`// Conditional classes
cn("px-4", isActive && "bg-primary")

// Resolve conflicts — consumer overrides internal
cn("rounded px-4 text-sm", className)
// If className = "px-8", result: "rounded text-sm px-8"

// Arrays and objects
cn(["px-4", "py-2"])
cn({ "px-4": true, "py-2": false })`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Props</h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Arg</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                ...inputs
              </td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                ClassValue[]
              </td>
              <td style={{ padding: "10px 12px" }}>
                Any number of class values — strings, arrays, objects, conditional values.
                Type: <code>ClassValue</code> from <code>clsx</code>.
              </td>
            </tr>
            <tr>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                return
              </td>
              <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                string
              </td>
              <td style={{ padding: "10px 12px" }}>
                The merged class string — conflicting Tailwind classes resolved.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        The utility is 5 lines — but it depends on <code>clsx</code> and <code>tailwind-merge</code>.
        Copy the file and install those two dependencies, or just import <code>cn</code> from{" "}
        <code>speedui-kit</code>.
      </p>
      <CodeBlock code={cnSource} language="ts" filename="cn.ts" />
    </article>
  );
}