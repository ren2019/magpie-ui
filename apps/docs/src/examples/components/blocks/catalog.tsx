import { useState } from "react";
import { CatalogBlock } from "@magpie-ui/react/blocks";

const plugins = [
  { id: "daily", name: "Daily digest", category: "Writing", description: "Summarize the day's notes." },
  { id: "outline", name: "Outline", category: "Writing", description: "Turn headings into a table of contents." },
  { id: "sync", name: "Folder sync", category: "Files", description: "Sync a local folder with the workspace." },
];

export default function CatalogExample() {
  const [installed, update] = useState(["daily"]);
  return <CatalogBlock items={plugins.map(item => ({ ...item, installed: installed.includes(item.id) }))}
    onInstallChange={(id, add) => update(add ? [...installed, id] : installed.filter(key => key !== id))} />;
}
