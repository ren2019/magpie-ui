import { useState } from "react";
import { RecordViewsBlock } from "@magpie-ui/react/blocks";

const columns = [
  { id: "todo", label: "To do" }, { id: "active", label: "Active" }, { id: "done", label: "Done" },
];
const tasks = [
  { id: "a", title: "Atlas research", owner: "Dana", columnId: "todo" },
  { id: "b", title: "Atlas review", owner: "Rae", columnId: "active" },
  { id: "c", title: "Studio review", owner: "Kai", columnId: "active" },
  { id: "d", title: "Publish report", owner: "Mika", columnId: "done" },
];

export default function ViewsExample() {
  const [selected, setSelected] = useState(new Set<string>());
  return <RecordViewsBlock items={tasks} columns={columns} selected={selected}
    onSelectionChange={setSelected} renderSummary={task => task.owner} />;
}
