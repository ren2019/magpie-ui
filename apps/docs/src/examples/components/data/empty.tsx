import { useState } from "react";
import { Badge, Button, Empty, EmptyDescription, EmptyTitle } from "@magpie-ui/react";

export default function EmptyExample() {
  const [added, setAdded] = useState(false);

  return added ? (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Badge>Starter project</Badge>
      <Button size="sm" variant="ghost" onClick={() => setAdded(false)}>Remove</Button>
    </div>
  ) : (
    <Empty>
      <EmptyTitle>No pinned projects</EmptyTitle>
      <EmptyDescription>Pin a project to open it from here.</EmptyDescription>
      <Button size="sm" variant="outline" onClick={() => setAdded(true)}>Pin a project</Button>
    </Empty>
  );
}
