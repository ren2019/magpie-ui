import { useState } from "react";
import {
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, Typography,
} from "@magpie-ui/react";

export default function ContextMenuExample() {
  const [status, setStatus] = useState("Available to your team");

  return (
    <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
      <ContextMenu>
        <ContextMenuTrigger>Roadmap.pdf</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onSelect={() => setStatus("Pinned")}>Pin file</ContextMenuItem>
          <ContextMenuItem onSelect={() => setStatus("Available to your team")}>Unpin file</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem disabled>Delete file</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <Typography variant="muted" role="status">{status}</Typography>
    </div>
  );
}
