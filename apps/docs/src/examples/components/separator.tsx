import { Separator, Typography } from "@magpie-ui/react";

export default function SeparatorExample() {
  return (
    <div style={{ display: "grid", gap: 8, width: "min(100%, 17rem)" }}>
      <Typography variant="p">Workspace settings</Typography>
      <Separator />
      <Typography variant="muted">Changes apply to this device.</Typography>
    </div>
  );
}
