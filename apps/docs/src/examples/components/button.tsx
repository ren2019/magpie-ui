import { useState } from "react";
import { Button } from "@magpie-ui/react";

export default function ButtonExample() {
  const [status, setStatus] = useState("Unsaved draft");

  return (
    <form
      style={{ display: "grid", gap: 8, justifyItems: "start" }}
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("Changes saved.");
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <Button type="submit">Save changes</Button>
        <Button variant="outline" onClick={() => setStatus("Changes discarded.")}>
          Discard
        </Button>
      </div>
      <span role="status" style={{ color: "var(--muted-foreground)" }}>{status}</span>
    </form>
  );
}
