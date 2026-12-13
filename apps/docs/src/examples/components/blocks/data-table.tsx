import { useState } from "react";
import { DataTableBlock } from "@magpie-ui/react/blocks";

const jobs = [
  { id: "101", name: "Sync notes", owner: "Mika", detail: "42 files transferred" },
  { id: "102", name: "Index assets", owner: "Rae", detail: "18 images indexed" },
  { id: "103", name: "Sync assets", owner: "Kai", detail: "No changes" },
  { id: "104", name: "Export report", owner: "Jo", detail: "PDF ready" },
];

export default function DataTableExample() {
  const [starred, setStarred] = useState(new Set<string>());
  return <DataTableBlock label="Job history" rows={jobs} pageSize={3}
    getRowId={job => job.id} getLabel={job => job.name}
    columns={[
      { id: "name", header: "Job", cell: job => (starred.has(job.id) ? "★ " : "") + job.name,
        compare: (a, b) => a.name.localeCompare(b.name) },
      { id: "owner", header: "Owner", cell: job => job.owner },
    ]}
    actionLabel="Star selected" onApply={ids => setStarred(new Set([...starred, ...ids]))}
    renderDetail={job => <><strong>{job.name}</strong>{job.detail}</>} />;
}
