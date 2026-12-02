import { useId } from "react";
import {
  Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@magpie-ui/react";

export default function SelectExample() {
  const id = useId();

  return (
    <div style={{ display: "grid", gap: 6, width: "min(100%, 12rem)" }}>
      <Label htmlFor={id}>Interface font</Label>
      <Select defaultValue="system">
        <SelectTrigger id={id}><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="system">System</SelectItem>
          <SelectItem value="serif">Serif</SelectItem>
          <SelectItem value="mono">Monospace</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
