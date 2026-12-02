import { useId, useState } from "react";
import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogTitle, DialogTrigger, Input, Label,
} from "@magpie-ui/react";

export default function DialogExample() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Studio workspace");
  const [draft, setDraft] = useState(name);

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (next) setDraft(name);
      setOpen(next);
    }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <span aria-live="polite">{name}</span>
        <DialogTrigger asChild>
          <Button variant="outline">Rename workspace</Button>
        </DialogTrigger>
      </div>
      <DialogContent>
        <DialogTitle>Rename workspace</DialogTitle>
        <DialogDescription>Change the name people see in their workspace list.</DialogDescription>
        <form
          style={{ display: "grid", gap: 8, marginTop: 14 }}
          onSubmit={(event) => {
            event.preventDefault();
            const nextName = draft.trim();
            if (!nextName) return;
            setName(nextName);
            setOpen(false);
          }}
        >
          <Label htmlFor={id}>Workspace name</Label>
          <Input id={id} value={draft} onChange={(event) => setDraft(event.currentTarget.value)} required />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button type="submit" disabled={!draft.trim()}>Save name</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
