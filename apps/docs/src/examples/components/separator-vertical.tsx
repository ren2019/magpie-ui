import { Separator } from "@magpie-ui/react";

export default function VerticalSeparatorExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <span>3 projects</span>
      <Separator orientation="vertical" />
      <span>12 notes</span>
      <Separator orientation="vertical" />
      <span>2 members</span>
    </div>
  );
}
