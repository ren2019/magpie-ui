import { useState } from "react";
import { Attachment, Button } from "@magpie-ui/react";

export default function AttachmentExample() {
  const [attached, setAttached] = useState(true);

  return (
    <div style={{ display: "grid", alignItems: "start", gap: 7 }}>
      {attached ? (
        <Attachment
          name="review-notes.pdf"
          description="PDF · 612 KB"
          media={<span aria-hidden="true" style={{ fontSize: 9 }}>PDF</span>}
          actions={<Button size="sm" variant="ghost" onClick={() => setAttached(false)}>Remove</Button>}
        />
      ) : (
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <span role="status">Attachment removed</span>
          <Button size="sm" variant="outline" onClick={() => setAttached(true)}>Restore file</Button>
        </div>
      )}
      <Attachment name="workspace.csv" description="CSV" state={{ kind: "uploading", progress: 64 }} />
    </div>
  );
}
