/**
 * Docs site shell — header, minimal page switcher, current page.
 *
 * A real docs site would grow a router and sidebar; this version
 * proves the concept with a simple nav.
 */

import { useState, type ReactNode } from "react";
import { LoginDocs } from "./pages/LoginDocs";
import { SignupDocs } from "./pages/SignupDocs";

type Page = "login" | "signup";

export default function App(): ReactNode {
  const [page, setPage] = useState<Page>("login");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "rgb(var(--speedui-bg))",
        color: "rgb(var(--speedui-fg))",
      }}
    >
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
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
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
          <span style={{ color: "rgb(var(--speedui-muted))", fontSize: 14 }}>
            Docs
          </span>
          <nav style={{ marginLeft: "auto", display: "flex", gap: 16 }}>
            <button
              type="button"
              onClick={() => setPage("login")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color:
                  page === "login"
                    ? "rgb(var(--speedui-primary))"
                    : "rgb(var(--speedui-muted))",
                fontWeight: page === "login" ? 600 : 400,
                fontSize: 14,
                padding: 0,
              }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setPage("signup")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color:
                  page === "signup"
                    ? "rgb(var(--speedui-primary))"
                    : "rgb(var(--speedui-muted))",
                fontWeight: page === "signup" ? 600 : 400,
                fontSize: 14,
                padding: 0,
              }}
            >
              Signup
            </button>
          </nav>
        </div>
      </header>
      <main>
        {page === "login" ? <LoginDocs /> : <SignupDocs />}
      </main>
    </div>
  );
}