import { useState } from "react";
import { Button, Spinner } from "@magpie-ui/react";

export default function SpinnerExample() {
  const [pending, setPending] = useState(true);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      {pending ? <><Spinner label="Sync in progress" /><span>Syncing projects</span></> : <span role="status">Sync finished</span>}
      <Button size="sm" variant="outline" onClick={() => setPending(!pending)}>
        {pending ? "Finish sync" : "Start sync"}
      </Button>
    </div>
  );
}
