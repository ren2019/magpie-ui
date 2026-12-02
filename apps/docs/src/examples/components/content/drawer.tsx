import { useState } from "react";
import {
  Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger, Input, Label,
} from "@magpie-ui/react";

export default function DrawerExample() {
  const [name, setName] = useState("Review notes");
  const [draft, setDraft] = useState(name);
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <span aria-live="polite">{name}</span>
      <Drawer open={open} onOpenChange={(next) => { if (next) setDraft(name); setOpen(next); }}>
        <DrawerTrigger asChild><Button variant="outline">Rename file</Button></DrawerTrigger>
        <DrawerContent closeLabel="Close file drawer">
          <DrawerTitle>Rename file</DrawerTitle>
          <DrawerDescription>Change the display name for this file.</DrawerDescription>
          <form
            style={{ display: "grid", gap: 8 }}
            onSubmit={(event) => {
              event.preventDefault();
              const updated = draft.trim();
              if (!updated) return;
              setName(updated);
              setOpen(false);
            }}
          >
            <Label htmlFor="drawer-demo-name">File name</Label>
            <Input id="drawer-demo-name" value={draft} onChange={(event) => setDraft(event.currentTarget.value)} required />
            <div style={{ display: "flex", justifyContent: "end", gap: 8 }}>
              <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
              <Button type="submit" disabled={!draft.trim()}>Save name</Button>
            </div>
          </form>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
