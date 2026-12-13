import { useState } from "react";
import { ListDetailBlock } from "@magpie-ui/react/blocks";

export default function ListDetailExample() {
  const [selected, setSelected] = useState("plan");
  const [message, setMessage] = useState("");
  return <>
    <ListDetailBlock selectedId={selected} onSelect={setSelected}
      onShare={(id, version) => setMessage("Share preview · " + id + " / " + version)}
      items={[
        { id: "plan", label: "Launch plan", group: "Studio", versions: [
          { label: "Version 2", content: "Open the beta on Friday. Review the feedback on Monday." },
          { label: "Version 1", content: "Invite the first ten reviewers." },
        ] },
        { id: "notes", label: "Field notes", group: "Archive", versions: [
          { label: "Version 1", content: "Two participants asked for keyboard navigation." },
        ] },
      ]} />
    <p role="status">{message}</p>
  </>;
}
