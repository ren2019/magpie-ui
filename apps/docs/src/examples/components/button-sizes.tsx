import { Button } from "@magpie-ui/react";

export default function ButtonSizesExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      <Button variant="outline" size="sm">Small</Button>
      <Button variant="outline">Default</Button>
      <Button variant="outline" size="icon" aria-label="Add item">
        <span aria-hidden="true">+</span>
      </Button>
    </div>
  );
}
