import { useState } from "react";
import { Login, ThemeProvider, type LoginCredentials } from "speedui-kit";

/**
 * Playground: renders Login in several configurations.
 * Each variant exercises a different aspect of the API.
 */

type Variant = "default" | "dark" | "custom" | "with-onsubmit" | "with-children";

function VariantSelector({
  value,
  onChange,
}: {
  value: Variant;
  onChange: (v: Variant) => void;
}) {
  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        left: 16,
        zIndex: 1000,
        background: "white",
        padding: 12,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
        fontFamily: "system-ui, sans-serif",
        fontSize: 13,
      }}
    >
      <label htmlFor="variant-select" style={{ fontWeight: 600, marginRight: 8 }}>
        Variant:
      </label>
      <select
        id="variant-select"
        value={value}
        onChange={(e) => onChange(e.target.value as Variant)}
      >
        <option value="default">Default (zero props)</option>
        <option value="dark">Dark theme</option>
        <option value="custom">Custom text + logo</option>
        <option value="with-onsubmit">With onSubmit</option>
        <option value="with-children">With children (social buttons)</option>
      </select>
    </div>
  );
}

export default function App() {
  const [variant, setVariant] = useState<Variant>("default");

  return (
    <>
      <VariantSelector value={variant} onChange={setVariant} />

      {variant === "default" && <Login />}

      {variant === "dark" && (
        <ThemeProvider theme="dark">
          <Login />
        </ThemeProvider>
      )}

      {variant === "custom" && (
        <Login
          title="Welcome to Acme"
          subtitle="Sign in to manage your projects"
          logo={
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgb(var(--speedui-primary))",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 20,
                margin: "0 auto 16px",
              }}
            >
              A
            </div>
          }
        />
      )}

      {variant === "with-onsubmit" && (
        <Login
          onSubmit={async (creds: LoginCredentials) => {
            console.log("Submitted credentials:", creds);
            await new Promise((r) => setTimeout(r, 1200));
          }}
          onSuccess={(creds: LoginCredentials) => console.log("Success:", creds)}
          onError={(err: unknown) => console.error("Error:", err)}
        />
      )}

      {variant === "with-children" && (
        <Login
          footer={
            <span>
              Need an account?{" "}
              <a href="#signup" style={{ color: "rgb(var(--speedui-primary))" }}>
                Sign up
              </a>
            </span>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button
              type="button"
              style={{
                padding: "8px 12px",
                border: "1px solid rgb(var(--speedui-border))",
                borderRadius: 6,
                background: "rgb(var(--speedui-bg))",
                color: "rgb(var(--speedui-fg))",
                cursor: "pointer",
              }}
            >
              Continue with Google
            </button>
            <button
              type="button"
              style={{
                padding: "8px 12px",
                border: "1px solid rgb(var(--speedui-border))",
                borderRadius: 6,
                background: "rgb(var(--speedui-bg))",
                color: "rgb(var(--speedui-fg))",
                cursor: "pointer",
              }}
            >
              Continue with GitHub
            </button>
          </div>
        </Login>
      )}
    </>
  );
}