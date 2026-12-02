import { useState } from "react";
import { Button, Card, Input } from "../design-system";

export function Settings() {
  const [name, setName] = useState("Acme");
  return (
    <div style={{ display: "grid", gap: "var(--space-4)" }}>
      <Card title="Workspace">
        <label style={{ display: "grid", gap: "var(--space-2)", fontSize: "var(--font-size-md)" }}>
          Workspace name
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <Button style={{ marginTop: "var(--space-4)" }}>Save changes</Button>
      </Card>
      <Card tone="danger">
        <h2 style={{ fontSize: "var(--font-size-lg)", margin: "0 0 6px", color: "var(--color-danger)" }}>Danger zone</h2>
        <p style={{ margin: "0 0 14px", color: "var(--color-text-muted)" }}>Deleting the workspace removes every project. It cannot be undone.</p>
        <button style={{ background: "var(--color-danger)", color: "var(--color-surface)", border: "none", borderRadius: "var(--radius-full)", padding: "var(--space-2) var(--space-4)", fontSize: "var(--font-size-md)" }}>
          Delete workspace
        </button>
      </Card>
    </div>
  );
}
