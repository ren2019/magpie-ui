import { useId } from "react";
import {
  Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@magpie-ui/react";

export default function SelectPlaceholderExample() {
  const id = useId();

  return (
    <div style={{ display: "grid", gap: 6, width: "min(100%, 14rem)" }}>
      <Label htmlFor={id}>Project visibility</Label>
      <Select>
        <SelectTrigger id={id}><SelectValue placeholder="Choose visibility" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="private">Private</SelectItem>
          <SelectItem value="team">Team only</SelectItem>
          <SelectItem value="public" disabled>Public (unavailable)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
