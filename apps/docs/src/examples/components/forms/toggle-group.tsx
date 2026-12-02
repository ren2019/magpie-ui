import { useState } from "react";
import { Field, FieldDescription, ToggleGroup, ToggleGroupItem } from "@magpie-ui/react";

export default function ToggleGroupExample() {
  const [view, setView] = useState("Table");
  return (
    <Field style={{ justifyItems: "start" }}>
      <ToggleGroup type="single" aria-label="Record view" value={view}
        onValueChange={(next) => { if (next) setView(next); }}
      >
        <ToggleGroupItem value="Table">Table</ToggleGroupItem>
        <ToggleGroupItem value="Cards">Cards</ToggleGroupItem>
        <ToggleGroupItem value="Board">Board</ToggleGroupItem>
      </ToggleGroup>
      <FieldDescription role="status">{view} view selected.</FieldDescription>
    </Field>
  );
}
