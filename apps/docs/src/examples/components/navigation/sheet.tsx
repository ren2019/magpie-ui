import { useId, useState } from "react";
import {
  Button, Label, Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger, Switch, Typography,
} from "@magpie-ui/react";

export default function SheetExample() {
  const id = useId();
  const [compact, setCompact] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      <Sheet>
        <SheetTrigger asChild><Button variant="outline">View settings</Button></SheetTrigger>
        <SheetContent>
          <SheetTitle>View settings</SheetTitle>
          <SheetDescription>Choose how project lists are displayed.</SheetDescription>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Label htmlFor={id}>Compact rows</Label>
            <Switch id={id} checked={compact} onCheckedChange={setCompact} />
          </div>
          <SheetClose asChild><Button>Done</Button></SheetClose>
        </SheetContent>
      </Sheet>
      <Typography variant="muted" role="status">{compact ? "Compact rows" : "Comfortable rows"}</Typography>
    </div>
  );
}
