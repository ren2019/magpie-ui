import { ScrollArea, Separator, Typography } from "@magpie-ui/react";

const events = ["Signed in", "Opened settings", "Viewed project", "Edited a note", "Uploaded a file", "Saved changes", "Signed out"];

export default function ScrollAreaExample() {
  return (
    <ScrollArea viewportLabel="Workspace activity" type="always" style={{ width: "min(100%, 20rem)", height: 112, border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>
      <div style={{ padding: "4px 13px 4px 7px" }}>
        {events.map((event, index) => (
          <div key={event}>
            {index > 0 && <Separator />}
            <Typography variant="p" style={{ paddingBlock: 5 }}>{event}</Typography>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
