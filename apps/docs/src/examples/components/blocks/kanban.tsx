import { useState } from "react";
import { Badge } from "@magpie-ui/react";
import { KanbanBlock } from "@magpie-ui/react/blocks";

const columns = [
  { id: "todo", label: "To do" }, { id: "doing", label: "In progress" }, { id: "done", label: "Done" },
];

export default function KanbanExample() {
  const [items, setItems] = useState([
    { id: "copy", title: "Review onboarding copy", columnId: "todo", team: "Design" },
    { id: "interview", title: "Interview beta users", columnId: "todo", team: "Research" },
    { id: "flow", title: "Improve invitations", columnId: "doing", team: "Product" },
    { id: "map", title: "Map the workspace", columnId: "done", team: "Design" },
  ]);
  return <KanbanBlock columns={columns} items={items}
    renderCard={item => <><strong>{item.title}</strong><Badge variant="secondary">{item.team}</Badge></>}
    onMove={(item, columnId, beforeId) => {
      const next = items.filter(card => card.id !== item.id);
      const index = next.findIndex(card => card.id === beforeId);
      next.splice(index < 0 ? next.length : index, 0, { ...item, columnId });
      setItems(next);
    }} />;
}
