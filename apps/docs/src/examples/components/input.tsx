import { useId, useState } from "react";
import { Input, Label } from "@magpie-ui/react";

export default function InputExample() {
  const id = useId();
  const [name, setName] = useState("");
  const maxLength = 40;

  return (
    <div style={{ display: "grid", gap: 6, width: "min(100%, 17rem)" }}>
      <Label htmlFor={id}>Project name</Label>
      <Input
        id={id}
        value={name}
        placeholder="Studio workspace"
        maxLength={maxLength}
        aria-describedby={`${id}-hint`}
        onChange={(event) => setName(event.currentTarget.value)}
      />
      <span id={`${id}-hint`} style={{ color: "var(--muted-foreground)" }}>
        {name.length} / {maxLength} characters
      </span>
    </div>
  );
}
