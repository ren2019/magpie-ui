import { useId } from "react";
import { Input, Label, Typography } from "@magpie-ui/react";

export default function LabelHintExample() {
  const id = useId();

  return (
    <div style={{ display: "grid", gap: 5, width: "min(100%, 17rem)" }}>
      <Label htmlFor={id}>Team slug</Label>
      <Input id={id} required aria-describedby={`${id}-hint`} />
      <Typography id={`${id}-hint`} variant="muted">
        Required. Use the short name from your team URL.
      </Typography>
    </div>
  );
}
