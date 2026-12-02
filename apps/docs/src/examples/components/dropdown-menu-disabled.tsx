import { useState } from "react";
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@magpie-ui/react";

export default function DisabledMenuItemExample() {
  const [status, setStatus] = useState("Shared with your team");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline">Sharing options</Button></DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setStatus("Link visibility checked.")}>
            Check visibility
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>Remove organization access</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status" style={{ color: "var(--muted-foreground)" }}>{status}</span>
    </div>
  );
}
