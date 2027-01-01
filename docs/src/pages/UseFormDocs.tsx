import { useState, type ReactNode } from "react";
import { useForm } from "speedui-kit";
import { Preview } from "../components/Preview";
import { CodeBlock } from "../components/CodeBlock";
import useFormSource from "../../../src/primitives/useForm.ts?raw";

interface OptionDoc {
  name: string;
  type: string;
  description: string;
}

interface ReturnDoc {
  name: string;
  type: string;
  description: string;
}

const OPTIONS: OptionDoc[] = [
  { name: "initialValues", type: "T", description: "Initial values for every field." },
  { name: "validate", type: "(values: T) => Partial<Record<keyof T, string>>", description: "Validation rules. Returns field → error message." },
  { name: "onSubmit", type: "(values: T) => void | Promise<void>", description: "When provided, replaces the demo simulation." },
  { name: "onSuccess", type: "(values: T) => void", description: "Called after demo completes or onSubmit resolves." },
  { name: "onError", type: "(error: unknown) => void", description: "Called when onSubmit rejects." },
  { name: "demoDelayMs", type: "number", description: "Simulated delay for demo mode (default: 800ms)." },
];

const RETURNS: ReturnDoc[] = [
  { name: "values", type: "T", description: "Current field values." },
  { name: "errors", type: "Partial<Record<keyof T, string>>", description: "Current field errors." },
  { name: "touched", type: "Partial<Record<keyof T, boolean>>", description: "Per-field touched state." },
  { name: "status", type: '"idle" | "submitting" | "success" | "error"', description: "Current submit lifecycle state." },
  { name: "isSubmitting", type: "boolean", description: "Convenience flag — status === 'submitting'." },
  { name: "isSuccess", type: "boolean", description: "Convenience flag — status === 'success'." },
  { name: "isError", type: "boolean", description: "Convenience flag — status === 'error'." },
  { name: "setValue", type: "(field, value) => void", description: "Set a field value. Clears that field's error." },
  { name: "setFieldTouched", type: "(field) => void", description: "Mark a field touched and validate it." },
  { name: "fieldProps", type: "(field) => FieldProps", description: "Return name/value/onChange/onBlur for use with <Input> — not a raw <input>." },
  { name: "handleSubmit", type: "(event?) => Promise<void>", description: "Validate, submit (or demo), transition status." },
  { name: "reset", type: "() => void", description: "Reset to initial values, clear errors, status → idle." },
];

/** The live demo form — uses a raw <input> to show useForm is truly headless. */
function DemoForm(): ReactNode {
  const form = useForm<{ email: string }>({
    initialValues: { email: "" },
    validate: (v) => (!v.email ? { email: "Email is required" } : {}),
  });

  return (
    <form
      onSubmit={form.handleSubmit}
      style={{ padding: 24, maxWidth: 400 }}
      noValidate
    >
      <label
        htmlFor="useform-email"
        style={{ display: "block", fontSize: 14, marginBottom: 4 }}
      >
        Email
      </label>
      <input
        id="useform-email"
        type="email"
        name="email"
        value={form.values.email}
        onChange={(e) => form.setValue("email", e.target.value)}
        onBlur={() => form.setFieldTouched("email")}
        style={{
          width: "100%",
          padding: "8px 10px",
          border: `1px solid ${
            form.touched.email && form.errors.email
              ? "rgb(var(--speedui-danger))"
              : "rgb(var(--speedui-border))"
          }`,
          borderRadius: 6,
          background: "rgb(var(--speedui-bg))",
          color: "rgb(var(--speedui-fg))",
        }}
      />
      {form.touched.email && form.errors.email && (
        <p
          style={{
            color: "rgb(var(--speedui-danger))",
            fontSize: 12,
            margin: "4px 0 0",
          }}
        >
          {form.errors.email}
        </p>
      )}
      <button
        type="submit"
        disabled={form.isSubmitting}
        style={{
          marginTop: 12,
          padding: "8px 16px",
          borderRadius: 6,
          border: "none",
          background: "rgb(var(--speedui-primary))",
          color: "white",
          cursor: form.isSubmitting ? "wait" : "pointer",
          fontSize: 14,
        }}
      >
        {form.isSubmitting
          ? "Submitting..."
          : form.isSuccess
            ? "Submitted ✓"
            : "Submit"}
      </button>
      {form.isSuccess && (
        <p
          style={{
            fontSize: 13,
            marginTop: 8,
            color: "rgb(var(--speedui-success))",
          }}
        >
          Submitted with: {form.values.email}
        </p>
      )}
    </form>
  );
}

export function UseFormDocs(): ReactNode {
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
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>useForm</h1>
      <p style={{ color: "rgb(var(--speedui-muted))", fontSize: 16, marginBottom: 24 }}>
        The headless form state hook. Owns field values, validation, submit lifecycle, and
        demo mode. Does not render — build any form UI on top.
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
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        A minimal form built directly with the hook and a raw <code>&lt;input&gt;</code> — proving
        useForm is truly headless. Try submitting empty → error appears. Submit with an email →
        demo mode succeeds after ~800ms.
      </p>
      <Preview title="Live — a form built with useForm">
        <DemoForm />
      </Preview>
      <CodeBlock
        code={`// With SpeedUI's <Input> — fieldProps does the wiring:
import { useForm, Input, Button } from "speedui-kit";

function MyForm() {
  const form = useForm<{ email: string }>({
    initialValues: { email: "" },
    validate: (v) => (!v.email ? { email: "Email is required" } : {}),
  });

  return (
    <form onSubmit={form.handleSubmit}>
      <Input {...form.fieldProps("email")} />
      {form.touched.email && form.errors.email && (
        <p>{form.errors.email}</p>
      )}
      <Button type="submit" loading={form.isSubmitting}>
        Submit
      </Button>
    </form>
  );
}`}
        language="tsx"
        filename="MyForm.tsx"
      />
      <p style={{ color: "rgb(var(--speedui-muted))", marginTop: 16, fontSize: 13 }}>
        With a raw <code>&lt;input&gt;</code>, wire the handlers yourself —{" "}
        <code>value={"{"}form.values.email{"}"}</code>,{" "}
        <code>onChange={"{"}(e) =&gt; form.setValue("email", e.target.value){"}"}</code>,{" "}
        <code>onBlur={"{"}() =&gt; form.setFieldTouched("email"){"}"}</code>. The{" "}
        <code>fieldProps</code> helper is designed for SpeedUI's <code>&lt;Input&gt;</code>, whose{" "}
        <code>onChange</code> is value-based, not event-based.
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Options — what you pass in
      </h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Option</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {OPTIONS.map((o) => (
              <tr key={o.name} style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                  {o.name}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                  {o.type}
                </td>
                <td style={{ padding: "10px 12px" }}>{o.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>
        Return value — what you get back
      </h2>
      <div style={{ overflow: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid rgb(var(--speedui-border))" }}>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Key</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Type</th>
              <th style={{ textAlign: "left", padding: "10px 12px", fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {RETURNS.map((r) => (
              <tr key={r.name} style={{ borderBottom: "1px solid rgb(var(--speedui-border))" }}>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13 }}>
                  {r.name}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgb(var(--speedui-muted))" }}>
                  {r.type}
                </td>
                <td style={{ padding: "10px 12px" }}>{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Demo mode</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        When no <code>onSubmit</code> is passed, the hook simulates a network round-trip —
        approximately 800ms — then transitions to success. This is what powers the zero-prop{" "}
        <code>&lt;Login /&gt;</code>. Pass <code>onSubmit</code> to replace the simulation with
        your own handler.
      </p>
      <CodeBlock
        code={`// With your own onSubmit:
const form = useForm({
  initialValues: { email: "" },
  validate: validateEmail,
  onSubmit: async (v) => {
    await api.login(v.email);
  },
});`}
        language="tsx"
      />

      <h2 style={{ fontSize: 22, fontWeight: 600, marginTop: 40 }}>Copy the source</h2>
      <p style={{ color: "rgb(var(--speedui-muted))", marginBottom: 16 }}>
        The hook is ~200 lines — no external dependencies beyond React. Copy it and own it.
      </p>
      <CodeBlock code={useFormSource} language="tsx" filename="useForm.ts" />
    </article>
  );
}