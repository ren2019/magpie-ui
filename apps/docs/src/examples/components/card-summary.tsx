import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@magpie-ui/react";

export default function CardSummaryExample() {
  return (
    <Card style={{ width: "min(100%, 17rem)" }}>
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>Space used by this workspace</CardDescription>
      </CardHeader>
      <CardContent>6.4 GB of 10 GB</CardContent>
    </Card>
  );
}
