import {
  Badge, Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from "@magpie-ui/react";

const runs = [
  { name: "Import checkpoints", owner: "Platform", status: "Complete" },
  { name: "Refresh usage reports", owner: "Operations", status: "Queued" },
  { name: "Validate credentials", owner: "Platform", status: "Running" },
];

export default function TableExample() {
  return (
    <Table aria-label="Recent jobs">
      <TableHeader><TableRow><TableHead>Job</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
      <TableBody>
        {runs.map((run) => (
          <TableRow key={run.name}>
            <TableHead scope="row">{run.name}</TableHead>
            <TableCell>{run.owner}</TableCell>
            <TableCell><Badge variant="secondary">{run.status}</Badge></TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableCaption>Most recent workspace jobs</TableCaption>
    </Table>
  );
}
