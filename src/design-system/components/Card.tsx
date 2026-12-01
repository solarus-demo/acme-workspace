import type { ReactNode } from "react";

/** A surface with the standard border, radius and padding. Use `tone="danger"` for a red border around destructive areas. */
export function Card({ title, tone, children }: { title?: string; tone?: "danger"; children: ReactNode }) {
  return (
    <section
      style={{
        background: "var(--color-surface)",
        border: tone === "danger" ? "1px solid var(--color-danger)" : "1px solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        padding: "var(--space-6)",
      }}
    >
      {title ? <h2 style={{ fontSize: "var(--font-size-lg)", fontWeight: 500, margin: "0 0 var(--space-4)" }}>{title}</h2> : null}
      {children}
    </section>
  );
}
