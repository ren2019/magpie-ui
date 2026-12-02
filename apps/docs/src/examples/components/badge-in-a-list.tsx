import { Badge, Separator, Typography } from "@magpie-ui/react";

export default function BadgeInAListExample() {
  const row = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 };

  return (
    <div style={{ display: "grid", gap: 7, width: "min(100%, 18rem)" }}>
      <div style={row}><Typography variant="small">Design review</Typography><Badge>Ready</Badge></div>
      <Separator />
      <div style={row}><Typography variant="small">Release notes</Typography><Badge variant="secondary">In progress</Badge></div>
    </div>
  );
}
