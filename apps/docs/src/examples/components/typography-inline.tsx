import { Typography } from "@magpie-ui/react";

export default function TypographyInlineExample() {
  return (
    <div style={{ display: "grid", gap: 5, justifyItems: "start" }}>
      <Typography variant="muted">Last edited today.</Typography>
      <Typography variant="small">Changes apply to everyone on the team.</Typography>
      <Typography variant="code">workspace.settings</Typography>
    </div>
  );
}
