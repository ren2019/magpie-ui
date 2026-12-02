import { useState } from "react";
import { Field, FieldDescription, Toggle } from "@magpie-ui/react";

export default function ToggleExample() {
  const [pinned, setPinned] = useState(false);
  return (
    <Field style={{ justifyItems: "start" }}>
      <Toggle variant="outline" pressed={pinned} onPressedChange={setPinned}>Pin workspace</Toggle>
      <FieldDescription role="status">{pinned ? "Workspace pinned." : "Workspace unpinned."}</FieldDescription>
    </Field>
  );
}
