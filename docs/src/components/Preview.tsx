/**
 * Preview — renders a live example in an isolated box.
 *
 * Deliberately does NOT render through an iframe. The component
 * library uses CSS variables scoped to a root element, so
 * examples won't collide with each other on the same page.
 *
 * Uses `data-theme` scoping to demo light and dark side by side
 * where relevant.
 */

import type { ReactNode } from "react";

export interface PreviewProps {
  title?: string;
  children: ReactNode;
  /** Render the preview on a neutral surface with a border. */
  framed?: boolean;
}

export function Preview({ title, children, framed = true }: PreviewProps): ReactNode {
  return (
    <div style={{ margin: "16px 0" }}>
      {title && (
        <div
          style={{
            fontSize: 12,
            color: "rgb(var(--speedui-muted))",
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {title}
        </div>
      )}
      <div
        style={
          framed
            ? {
                border: "1px solid rgb(var(--speedui-border))",
                borderRadius: 8,
                overflow: "auto",
                maxHeight: 700,
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}