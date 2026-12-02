import { useState } from "react";
import { Badge, DataTable } from "@magpie-ui/react";
import type { DataTableColumn } from "@magpie-ui/react";

const projects = [
  { id: "atlas", name: "Atlas", owner: "Platform", state: "Active" },
  { id: "beacon", name: "Beacon", owner: "Operations", state: "Paused" },
  { id: "cedar", name: "Cedar", owner: "Design", state: "Active" },
  { id: "delta", name: "Delta", owner: "Platform", state: "Active" },
  { id: "studio", name: "Studio", owner: "Design", state: "Draft" },
  { id: "tandem", name: "Tandem", owner: "Operations", state: "Draft" },
  { id: "vista", name: "Vista", owner: "Design", state: "Paused" },
];
type Project = (typeof projects)[number];

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Project", cell: (row) => row.name, compare: (a, b) => a.name.localeCompare(b.name) },
  { id: "owner", header: "Team", cell: (row) => row.owner },
  { id: "state", header: "Status", cell: (row) => <Badge variant="secondary">{row.state}</Badge> },
];

export default function DataTableExample() {
  const [selected, setSelected] = useState(new Set<string>());

  return (
    <DataTable
      label="Workspace projects"
      rows={projects}
      columns={columns}
      getRowId={(project) => project.id}
      pageSize={3}
      filter={{
        label: "Filter projects",
        matches: (project, query) => [project.name, project.owner, project.state].some(
          (field) => field.toLowerCase().includes(query.toLowerCase()),
        ),
      }}
      selection={{ ids: selected, getLabel: (project) => `Select ${project.name}`, onChange: setSelected }}
    />
  );
}
