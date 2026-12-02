import { useState } from "react";
import { Alert, AlertDescription, AlertTitle, Button } from "@magpie-ui/react";

export default function AlertExample() {
  const [error, setError] = useState(false);

  return (
    <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
      <Alert variant={error ? "destructive" : "default"} role={error ? "alert" : "status"}>
        <AlertTitle>{error ? "Sync failed" : "Sync scheduled"}</AlertTitle>
        <AlertDescription>{error ? "Your draft is available locally. Retry when you are online." : "The next sync starts at 18:00."}</AlertDescription>
      </Alert>
      <Button size="sm" variant="outline" onClick={() => setError(!error)}>
        {error ? "Show informative state" : "Show failure state"}
      </Button>
    </div>
  );
}
