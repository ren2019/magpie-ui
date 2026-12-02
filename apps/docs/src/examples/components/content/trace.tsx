import { useState } from "react";
import { Button, Trace } from "@magpie-ui/react";
import type { TraceStep } from "@magpie-ui/react";

export default function TraceExample() {
  const [resolved, setResolved] = useState(false);
  const steps: TraceStep[] = [
    { id: "workspace", label: "Read workspace", status: "complete", details: "Found three active projects." },
    { id: "archive", label: "Read archived notes", status: resolved ? "complete" : "error", details: resolved ? "Archive opened." : "The archive was temporarily unavailable." },
    { id: "summary", label: "Build summary", status: resolved ? "complete" : "queued" },
  ];

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 8 }}>
      <Trace steps={steps} aria-label="Project summary steps" />
      <Button size="sm" variant="outline" onClick={() => setResolved(!resolved)}>{resolved ? "Reset trace" : "Retry archive"}</Button>
    </div>
  );
}
