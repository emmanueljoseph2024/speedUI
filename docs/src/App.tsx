/**
 * Docs site shell — header, minimal page switcher, current page.
 */

import { useState, type CSSProperties, type ReactNode } from "react";
import { LoginDocs } from "./pages/LoginDocs";
import { SignupDocs } from "./pages/SignupDocs";
import { PasswordResetDocs } from "./pages/PasswordResetDocs";
import { DashboardDocs } from "./pages/DashboardDocs";

type Page = "login" | "signup" | "password-reset" | "dashboard";

export default function App(): ReactNode {
  const [page, setPage] = useState<Page>("login");

  const navButtonStyle = (active: boolean): CSSProperties => ({
    background: "none",
    border: "none",
    cursor: "pointer",
    color: active
      ? "rgb(var(--speedui-primary))"
      : "rgb(var(--speedui-muted))",
    fontWeight: active ? 600 : 400,
    fontSize: 14,
    padding: 0,
  });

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
              style={navButtonStyle(page === "login")}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setPage("signup")}
              style={navButtonStyle(page === "signup")}
            >
              Signup
            </button>
            <button
              type="button"
              onClick={() => setPage("password-reset")}
              style={navButtonStyle(page === "password-reset")}
            >
              PasswordReset
            </button>
            <button
              type="button"
              onClick={() => setPage("dashboard")}
              style={navButtonStyle(page === "dashboard")}
            >
              Dashboard
            </button>
          </nav>
        </div>
      </header>
      <main>
        {page === "login" && <LoginDocs />}
        {page === "signup" && <SignupDocs />}
        {page === "password-reset" && <PasswordResetDocs />}
        {page === "dashboard" && <DashboardDocs />}
      </main>
    </div>
  );
}