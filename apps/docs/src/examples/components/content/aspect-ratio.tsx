import { useState } from "react";
import { AspectRatio, Button } from "@magpie-ui/react";

export default function AspectRatioExample() {
  const [ratio, setRatio] = useState<"wide" | "square">("wide");

  return (
    <div style={{ maxWidth: 235, display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 6 }}>
        <Button size="sm" variant="outline" aria-pressed={ratio === "wide"} onClick={() => setRatio("wide")}>16:9</Button>
        <Button size="sm" variant="outline" aria-pressed={ratio === "square"} onClick={() => setRatio("square")}>1:1</Button>
      </div>
      <AspectRatio ratio={ratio === "wide" ? 16 / 9 : 1}>
        <div style={{ display: "grid", height: "100%", placeItems: "center", color: "var(--muted-foreground)" }}>
          {ratio === "wide" ? "Wide preview" : "Square preview"}
        </div>
      </AspectRatio>
    </div>
  );
}
