import { useState } from "react";
import { Label, NativeSelect, Switch } from "@magpie-ui/react";
import { SettingsBlock } from "@magpie-ui/react/blocks";

export default function SettingsExample() {
  const [section, setSection] = useState(() => new URLSearchParams(location.search).get("section") ?? "appearance");
  const [width, setWidth] = useState(() => Number(localStorage.getItem("settings-width")) || 32);
  const [compact, setCompact] = useState(true);
  const [digest, setDigest] = useState("Weekly");
  return <SettingsBlock title="Workspace preferences" activeId={section}
    width={width} onWidthChange={next => {
      setWidth(next);
      localStorage.setItem("settings-width", String(next));
    }}
    onNavigate={id => {
      const url = new URL(location.href);
      url.searchParams.set("section", id);
      history.replaceState(null, "", url);
      setSection(id);
    }}
    items={[
      { id: "appearance", label: "Appearance", content: <>
        <div className="mp-block-row">
          <Label htmlFor="compact">Compact list rows</Label>
          <Switch id="compact" checked={compact} onCheckedChange={setCompact} />
        </div>
        <small>{compact ? "Show more records per page." : "Leave more space between records."}</small>
      </> },
      { id: "digest", label: "Notifications", content: <>
        <Label htmlFor="digest">Activity digest</Label>
        <NativeSelect id="digest" value={digest} onChange={event => setDigest(event.target.value)}>
          <option>Daily</option><option>Weekly</option><option>Never</option>
        </NativeSelect>
      </> },
    ]} />;
}
