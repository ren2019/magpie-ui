import { useId, useState } from "react";
import { Avatar, AvatarFallback, Button, HoverCard, HoverCardContent, HoverCardTrigger } from "@magpie-ui/react";

export default function HoverCardExample() {
  const id = useId();
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <HoverCard openDelay={150}>
        <HoverCardTrigger asChild>
          <Button variant="outline" size="sm" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
            Mina Chen
          </Button>
        </HoverCardTrigger>
        <HoverCardContent>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar><AvatarFallback aria-hidden="true">MC</AvatarFallback></Avatar>
            <div>
              <strong>Mina Chen</strong>
              <div style={{ color: "var(--muted-foreground)" }}>Design · Workspace admin</div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
      <p id={id} hidden={!expanded} style={{ margin: "8px 0 0" }}>Design · Workspace admin</p>
    </>
  );
}
