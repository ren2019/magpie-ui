import { Kbd, Typography } from "@magpie-ui/react";

export default function KbdExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 5 }}>
      <Typography variant="small">Open the context menu</Typography>
      <Kbd>Shift</Kbd>
      <span aria-hidden="true">+</span>
      <Kbd>F10</Kbd>
    </div>
  );
}
