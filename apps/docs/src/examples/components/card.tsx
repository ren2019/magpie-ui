import { useState } from "react";
import {
  Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@magpie-ui/react";

export default function CardExample() {
  const [joined, setJoined] = useState(false);

  return (
    <Card style={{ width: "min(100%, 17rem)" }}>
      <CardHeader>
        <CardTitle>Studio workspace</CardTitle>
        <CardDescription>Projects and notes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="secondary">{joined ? "Member" : "Public"}</Badge>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="outline" onClick={() => setJoined(!joined)}>
          {joined ? "Leave workspace" : "Join workspace"}
        </Button>
      </CardFooter>
    </Card>
  );
}
