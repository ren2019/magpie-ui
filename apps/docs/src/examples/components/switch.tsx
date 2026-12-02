import { useId, useState } from "react";
import { Label, Switch } from "@magpie-ui/react";

export default function SwitchExample() {
  const id = useId();
  const [enabled, setEnabled] = useState(true);

  return (
    <div style={{ display: "grid", gap: 5, width: "min(100%, 15rem)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <Label htmlFor={id}>Notifications</Label>
        <Switch id={id} checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <span role="status" style={{ color: "var(--muted-foreground)" }}>
        {enabled ? "Notifications are on." : "Notifications are off."}
      </span>
    </div>
  );
}
