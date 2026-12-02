import { useId, useState } from "react";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, Input, Label } from "@magpie-ui/react";

export default function CollapsibleExample() {
  const id = useId();
  const [name, setName] = useState("Studio");

  return (
    <Collapsible>
      <CollapsibleTrigger asChild><Button variant="outline">Advanced settings</Button></CollapsibleTrigger>
      <CollapsibleContent>
        <div style={{ display: "grid", gap: 4, maxWidth: "15rem" }}>
          <Label htmlFor={id}>Project prefix</Label>
          <Input id={id} value={name} onChange={(event) => setName(event.currentTarget.value)} />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
