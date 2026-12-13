import { useState } from "react";
import { SidebarBlock } from "@magpie-ui/react/blocks";

export default function SidebarExample() {
  const [active, navigate] = useState("today");
  return <SidebarBlock title="Studio" activeId={active} onNavigate={navigate} items={[
    { group: "Workspace", id: "today", label: "Today", content: <><strong>09:30 · Design review</strong><p>Review the keyboard shortcuts for the new editor.</p></> },
    { group: "Workspace", id: "updates", label: "Updates", content: "Iris shared the release checklist." },
    { group: "Projects", id: "atlas", label: "Atlas", content: "3 tasks are waiting for review." },
    { group: "Projects", id: "studio", label: "Studio", content: "All tasks are complete." },
  ]} />;
}
