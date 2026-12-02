import { useState } from "react";
import { Command, Typography } from "@magpie-ui/react";

const actions = [
  { id: "projects", label: "Open projects", searchTerms: ["board"] },
  { id: "settings", label: "Open settings", searchTerms: ["preferences"] },
  { id: "export", label: "Export workspace", disabled: true },
];

export default function CommandExample() {
  const [current, setCurrent] = useState("Workspace overview");

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Command actions={actions} onSelect={(action) => setCurrent(action.label)} />
      <Typography variant="muted" role="status">{current}</Typography>
    </div>
  );
}
