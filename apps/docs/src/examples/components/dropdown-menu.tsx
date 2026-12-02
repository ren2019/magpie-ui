import { useState } from "react";
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@magpie-ui/react";

export default function DropdownMenuExample() {
  const [status, setStatus] = useState("Active project");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Project actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={() => setStatus("Project duplicated.")}>
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setStatus("Project archived.")}>
            Archive
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status" style={{ color: "var(--muted-foreground)" }}>{status}</span>
    </div>
  );
}
