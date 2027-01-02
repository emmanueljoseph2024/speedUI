import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { OverviewDocs } from "./pages/OverviewDocs";
import { LoginDocs } from "./pages/LoginDocs";
import { SignupDocs } from "./pages/SignupDocs";
import { PasswordResetDocs } from "./pages/PasswordResetDocs";
import { DashboardDocs } from "./pages/DashboardDocs";
import { ButtonDocs } from "./pages/ButtonDocs";
import { InputDocs } from "./pages/InputDocs";
import { CheckboxDocs } from "./pages/CheckboxDocs";
import { CardDocs } from "./pages/CardDocs";
import { AlertDocs } from "./pages/AlertDocs";
import { SpinnerDocs } from "./pages/SpinnerDocs";
import { LinkDocs } from "./pages/LinkDocs";
import { AuthCardDocs } from "./pages/AuthCardDocs";
import { UseFormDocs } from "./pages/UseFormDocs";
import { ThemeProviderDocs } from "./pages/ThemeProviderDocs";
import { UseThemeDocs } from "./pages/UseThemeDocs";
import { TokensDocs } from "./pages/TokensDocs";
import { CnDocs } from "./pages/CnDocs";
import { BadgeDocs } from "./pages/BadgeDocs";
import { AvatarDocs } from "./pages/AvatarDocs";
import { TooltipDocs } from "./pages/TooltipDocs";
import { SelectDocs } from "./pages/SelectDocs";
import { TabsDocs } from "./pages/TabsDocs";
import { TableDocs } from "./pages/TableDocs";
import { DropdownDocs } from "./pages/DropdownDocs";
import { ModalDocs } from "./pages/ModalDocs";

type Page =
  | "overview"
  | "login"
  | "signup"
  | "password-reset"
  | "dashboard"
  | "button"
  | "input"
  | "checkbox"
  | "card"
  | "alert"
  | "spinner"
  | "link"
  | "authcard"
  | "useform"
  | "themeprovider"
  | "usetheme"
  | "tokens"
  | "cn"
   | "badge"
  | "avatar"
    | "tooltip"
  | "select"
    | "tabs"
  | "table"
    | "dropdown"
  | "modal";

interface NavGroup {
  label: string;
  items: { page: Page; label: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ page: "overview", label: "Introduction" }],
  },
  {
    label: "Pages",
    items: [
      { page: "login", label: "Login" },
      { page: "signup", label: "Signup" },
      { page: "password-reset", label: "PasswordReset" },
      { page: "dashboard", label: "Dashboard" },
    ],
  },
  {
    label: "Sections",
    items: [{ page: "authcard", label: "AuthCard" }],
  },
  {
    label: "Components",
    items: [
      { page: "button", label: "Button" },
      { page: "input", label: "Input" },
      { page: "checkbox", label: "Checkbox" },
      { page: "card", label: "Card" },
      { page: "alert", label: "Alert" },
      { page: "spinner", label: "Spinner" },
      { page: "link", label: "Link" },
       { page: "badge", label: "Badge" },
      { page: "avatar", label: "Avatar" },
     { page: "tooltip", label: "Tooltip" },
      { page: "select", label: "Select" },
       { page: "tabs", label: "Tabs" },
      { page: "table", label: "Table" },
      { page: "dropdown", label: "Dropdown" },
      { page: "modal", label: "Modal" },
    ],
  },
  {
    label: "Primitives",
    items: [{ page: "useform", label: "useForm" }],
  },
  {
    label: "Theme",
    items: [
      { page: "themeprovider", label: "ThemeProvider" },
      { page: "usetheme", label: "useTheme" },
      { page: "tokens", label: "Tokens" },
    ],
  },
  {
    label: "Utilities",
    items: [{ page: "cn", label: "cn" }],
  },
];

export default function App(): ReactNode {
  const [page, setPage] = useState<Page>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const measure = () => setHeaderHeight(el.getBoundingClientRect().height);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const navButtonStyle = (active: boolean): CSSProperties => ({
    background: active ? "rgb(var(--speedui-primary-soft))" : "transparent",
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
        ref={headerRef}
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

        {menuOpen && (
          <>
            <div
              onClick={() => setMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                top: headerHeight,
                background: "rgba(0, 0, 0, 0.1)",
                zIndex: 15,
              }}
              aria-hidden="true"
            />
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
                boxShadow:
                  "0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                padding: 8,
                minWidth: 220,
                maxHeight: "calc(100vh - 100px)",
                overflowY: "auto",
                zIndex: 25,
              }}
            >
              {NAV_GROUPS.map((group, groupIndex) => (
                <div key={group.label}>
                  <p
                    style={{
                      margin: 0,
                      padding: "8px 12px 4px",
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "rgb(var(--speedui-muted))",
                    }}
                  >
                    {group.label}
                  </p>
                  {group.items.map((item) => (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => handleNavClick(item.page)}
                      style={navButtonStyle(page === item.page)}
                    >
                      {item.label}
                    </button>
                  ))}
                  {groupIndex < NAV_GROUPS.length - 1 && (
                    <div
                      style={{
                        height: 1,
                        background: "rgb(var(--speedui-border))",
                        margin: "8px 0",
                      }}
                    />
                  )}
                </div>
              ))}
            </nav>
          </>
        )}
      </header>
      <main>
        {page === "overview" && <OverviewDocs />}
        {page === "login" && <LoginDocs />}
        {page === "signup" && <SignupDocs />}
        {page === "password-reset" && <PasswordResetDocs />}
        {page === "dashboard" && <DashboardDocs />}
        {page === "button" && <ButtonDocs />}
        {page === "input" && <InputDocs />}
        {page === "checkbox" && <CheckboxDocs />}
        {page === "card" && <CardDocs />}
        {page === "alert" && <AlertDocs />}
        {page === "spinner" && <SpinnerDocs />}
        {page === "link" && <LinkDocs />}
        {page === "authcard" && <AuthCardDocs />}
        {page === "useform" && <UseFormDocs />}
        {page === "themeprovider" && <ThemeProviderDocs />}
        {page === "usetheme" && <UseThemeDocs />}
        {page === "tokens" && <TokensDocs />}
        {page === "cn" && <CnDocs />}
        {page === "badge" && <BadgeDocs />}
        {page === "avatar" && <AvatarDocs />}
        {page === "tooltip" && <TooltipDocs />}
        {page === "select" && <SelectDocs />}
        {page === "tabs" && <TabsDocs />}
        {page === "table" && <TableDocs />}
        {page === "dropdown" && <DropdownDocs />}
        {page === "modal" && <ModalDocs />}
      </main>
    </div>
  );
}