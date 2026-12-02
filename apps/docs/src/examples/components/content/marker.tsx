import { useState } from "react";
import { Button, Marker } from "@magpie-ui/react";

export default function MarkerExample() {
  const [reviewed, setReviewed] = useState(false);

  return (
    <div style={{ display: "grid", gap: 7 }}>
      <Marker variant="separator">Today</Marker>
      <Marker variant="note">Shared with everyone in the workspace</Marker>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Marker>{reviewed ? "Review complete" : "Waiting for review"}</Marker>
        <Button size="sm" variant="outline" onClick={() => setReviewed(!reviewed)}>
          {reviewed ? "Reopen review" : "Mark reviewed"}
        </Button>
      </div>
    </div>
  );
}
