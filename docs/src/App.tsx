/**
 * Docs site shell — header, minimal layout, current page.
 * A real docs site would grow a router and nav sidebar; this
 * version proves the concept with one page.
 */

import { type ReactNode } from "react";
import { LoginDocs } from "./pages/LoginDocs";

export default function App(): ReactNode {
  return (
    <div style={{ minHeight: "100vh", background: "rgb(var(--speedui-bg))", color: "rgb(var(--speedui-fg))" }}>
      <header
        style={{
          borderBottom: "1px solid rgb(var(--speedui-border))",
          padding: "14px 24px",
          position: "sticky",
          top: 0,
          background: "rgb(var(--speedui-bg))",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: "rgb(var(--speedui-primary))",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <span style={{ fontWeight: 600 }}>SpeedUI</span>
          <span style={{ color: "rgb(var(--speedui-muted))", fontSize: 14 }}>Docs</span>
        </div>
      </header>
      <main>
        <LoginDocs />
      </main>
    </div>
  );
}