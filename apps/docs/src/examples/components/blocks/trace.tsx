import { useState } from "react";
import { TraceViewerBlock } from "@magpie-ui/react/blocks";

export default function TraceViewerExample() {
  const [attempt, setAttempt] = useState(1);
  const ok = attempt > 1;
  const response = ok ? "Archive opened." : "Archive unavailable.";
  return <TraceViewerBlock title={"Workspace sync · Attempt " + attempt}
    steps={[
      { id: "load", label: "Read projects", status: "complete", details: "3 active projects" },
      { id: "fetch", label: "Fetch archive", status: ok ? "complete" : "error", details: response },
    ]}
    response={response} raw={JSON.stringify({ attempt, ok }, null, 2)}
    events={["Read projects", response].join("\n")}
    comparison={{ before: "owner=sample", after: "owner=[hidden]" }}
    onRetry={() => setAttempt(attempt + 1)} />;
}
