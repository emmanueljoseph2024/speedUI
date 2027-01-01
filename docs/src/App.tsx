/**
 * Docs site shell — header with hamburger menu, minimal page switcher.
 *
 * The nav lives in a collapsible menu — opens via the hamburger button
 * (works on both desktop and mobile). Clicking a nav item closes the
 * menu. A backdrop behind the menu closes it on outside click.
 */

import { useState, type CSSProperties, type ReactNode } from "react";
import { LoginDocs } from "./pages/LoginDocs";
import { SignupDocs } from "./pages/SignupDocs";
import { PasswordResetDocs } from "./pages/PasswordResetDocs";
import { DashboardDocs } from "./pages/DashboardDocs";

type Page = "login" | "signup" | "password-reset" | "dashboard";

const NAV_ITEMS: { page: Page; label: string }[] = [
  { page: "login", label: "Login" },
  { page: "signup", label: "Signup" },
  { page: "password-reset", label: "PasswordReset" },
  { page: "dashboard", label: "Dashboard" },
];

export default function App(): ReactNode {
  const [page, setPage] = useState<Page>("login");
  const [menuOpen, setMenuOpen] = useState(false);

  const navButtonStyle = (active: boolean): CSSProperties => ({
    background: "none",
    border: "none",
    cursor: "pointer",
    color: active
      ? "rgb(var(--speedui-primary))"
      : "rgb(var(--speedui-fg))",
    fontWeight: active ? 600 : 400,
    fontSize: 14,
    padding: "8px 12px",
    textAlign: "left",
    width: "100%",
    borderRadius: 6,
    display: "block",
  });

  const handleNavClick = (target: Page) => {
    setPage(target);
    setMenuOpen(false);
  };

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
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Brand */}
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

          {/* Hamburger button — pushed to the right */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="docs-nav-menu"
            style={{
              marginLeft: "auto",
              background: "none",
              border: "1px solid rgb(var(--speedui-border))",
              borderRadius: 6,
              cursor: "pointer",
              padding: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgb(var(--speedui-fg))",
            }}
          >
            {menuOpen ? (
              // X icon when open
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            ) : (
              // Hamburger icon when closed
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
            )}
          </button>
        </div>

        {/* Menu — dropdown positioned below the header */}
        {menuOpen && (
          <>
            {/* Backdrop — clicking closes the menu */}
            <div
              onClick={() => setMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                top: 60,
                background: "rgba(0, 0, 0, 0.1)",
                zIndex: 15,
              }}
              aria-hidden="true"
            />
            {/* Menu panel */}
            <nav
              id="docs-nav-menu"
              aria-label="Docs navigation"
              style={{
                position: "absolute",
                top: "100%",
                right: 24,
                marginTop: 8,
                background: "rgb(var(--speedui-bg))",
                border: "1px solid rgb(var(--speedui-border))",
                borderRadius: 8,
                boxShadow: "0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                padding: 8,
                minWidth: 200,
                zIndex: 25,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  style={{
                    ...navButtonStyle(page === item.page),
                    background:
                      page === item.page
                        ? "rgb(var(--speedui-primary-soft))"
                        : "transparent",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </>
        )}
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