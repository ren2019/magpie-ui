import { useState } from "react";
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Typography } from "@magpie-ui/react";

export default function TooltipExample() {
  const [status, setStatus] = useState("Unsynced changes");

  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      <TooltipProvider delayDuration={250}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button aria-label="Sync settings" variant="outline" size="icon" onClick={() => setStatus("Settings synced")}>↻</Button>
          </TooltipTrigger>
          <TooltipContent>Upload local settings</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Typography variant="muted" role="status">{status}</Typography>
    </div>
  );
}
