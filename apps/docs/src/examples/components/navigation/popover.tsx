import { useId, useState } from "react";
import { Button, Input, Label, Popover, PopoverClose, PopoverContent, PopoverTrigger, Typography } from "@magpie-ui/react";

export default function PopoverExample() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState("25");
  const [draft, setDraft] = useState(limit);

  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      <Popover open={open} onOpenChange={(next) => {
        if (next) setDraft(limit);
        setOpen(next);
      }}>
        <PopoverTrigger asChild><Button variant="outline">Page options</Button></PopoverTrigger>
        <PopoverContent align="start" aria-label="Page options">
          <form style={{ display: "grid", gap: 8, width: "10rem" }} onSubmit={(event) => {
            event.preventDefault();
            setLimit(draft);
            setOpen(false);
          }}>
            <Label htmlFor={id}>Items per page</Label>
            <Input id={id} type="number" min={1} max={100} required value={draft} onChange={(event) => setDraft(event.currentTarget.value)} />
            <div style={{ display: "flex", gap: 6 }}>
              <PopoverClose asChild><Button size="sm" variant="outline">Cancel</Button></PopoverClose>
              <Button size="sm" type="submit">Apply</Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
      <Typography variant="muted" role="status">{limit} items per page</Typography>
    </div>
  );
}
