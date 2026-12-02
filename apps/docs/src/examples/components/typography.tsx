import { Typography } from "@magpie-ui/react";

export default function TypographyExample() {
  return (
    <div style={{ display: "grid", gap: 5 }}>
      <Typography variant="h2">Project settings</Typography>
      <Typography variant="h3">Access</Typography>
      <Typography variant="p">Choose who can open this workspace.</Typography>
    </div>
  );
}
