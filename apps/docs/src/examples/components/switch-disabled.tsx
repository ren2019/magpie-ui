import { useId } from "react";
import { Label, Switch, Typography } from "@magpie-ui/react";

export default function DisabledSwitchExample() {
  const id = useId();

  return (
    <div style={{ display: "grid", gap: 5, width: "min(100%, 15rem)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <Label htmlFor={id}>Automatic backups</Label>
        <Switch id={id} defaultChecked disabled aria-describedby={`${id}-note`} />
      </div>
      <Typography variant="muted" id={`${id}-note`}>
        Managed by your organization.
      </Typography>
    </div>
  );
}
