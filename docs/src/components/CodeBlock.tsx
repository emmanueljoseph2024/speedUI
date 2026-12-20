/**
 * CodeBlock — a copy-to-clipboard code display.
 *
 * Intentionally avoids a syntax highlighter dependency. Code is
 * rendered verbatim in a monospace font; a copy button is the
 * primary interaction. This is what makes the "copy-paste source"
 * escape hatch (Decision 8) real.
 */

import { useState, type ReactNode } from "react";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps): ReactNode {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be unavailable in non-secure contexts
    }
  };

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 8,
        border: "1px solid rgb(var(--speedui-border))",
        background: "rgb(var(--speedui-surface))",
        margin: "16px 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          borderBottom: "1px solid rgb(var(--speedui-border))",
          fontSize: 12,
          color: "rgb(var(--speedui-muted))",
        }}
      >
        <span>
          {filename ?? language ?? "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            padding: "2px 8px",
            border: "1px solid rgb(var(--speedui-border))",
            borderRadius: 4,
            background: "rgb(var(--speedui-bg))",
            color: "rgb(var(--speedui-fg))",
            cursor: "pointer",
            fontSize: 12,
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: 12,
          overflow: "auto",
          fontSize: 13,
          lineHeight: 1.55,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          color: "rgb(var(--speedui-fg))",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}