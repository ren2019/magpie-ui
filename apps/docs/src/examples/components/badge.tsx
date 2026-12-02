import { Badge } from "@magpie-ui/react";

export default function BadgeExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Badge>Ready</Badge>
      <Badge variant="secondary">In progress</Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  );
}
