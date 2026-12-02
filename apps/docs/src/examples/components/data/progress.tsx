import { useState } from "react";
import { Button, Progress, Typography } from "@magpie-ui/react";

export default function ProgressExample() {
  const [complete, setComplete] = useState(3);

  return (
    <div style={{ display: "grid", gap: 7, width: "min(100%, 20rem)" }}>
      <Typography variant="small">Imported records · {complete} of 5</Typography>
      <Progress aria-label="Imported records" value={complete} max={5} />
      <Button size="sm" variant="outline" style={{ justifySelf: "start" }}
        onClick={() => setComplete(complete === 5 ? 0 : complete + 1)}>
        {complete === 5 ? "Reset import" : "Import next record"}
      </Button>
    </div>
  );
}
