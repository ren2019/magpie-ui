import { useState } from "react";
import { Button, Skeleton, Typography } from "@magpie-ui/react";

export default function SkeletonExample() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ display: "grid", gap: 7, justifyItems: "start" }}>
      <div aria-busy={!loaded} style={{ display: "grid", gap: 5, width: "min(100%, 16rem)" }}>
        {loaded ? <>
          <Typography variant="h3">Workspace activity</Typography>
          <Typography variant="muted">3 projects changed this week.</Typography>
        </> : <>
          <Skeleton style={{ width: "58%", height: 17 }} />
          <Skeleton style={{ width: "84%", height: 12 }} />
        </>}
      </div>
      <Button size="sm" variant="outline" onClick={() => setLoaded(!loaded)}>
        {loaded ? "Show loading state" : "Show loaded state"}
      </Button>
    </div>
  );
}
