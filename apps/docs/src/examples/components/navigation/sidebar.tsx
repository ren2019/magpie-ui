import { useState } from "react";
import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarLink, Typography } from "@magpie-ui/react";

const links = ["General", "Members", "Notifications"];

export default function SidebarExample() {
  const [page, setPage] = useState("General");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "start" }}>
      <Sidebar aria-label="Workspace settings">
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          {links.map((name) => (
            <SidebarLink key={name} href={`#${name.toLowerCase()}`} aria-current={page === name ? "page" : undefined} onClick={(event) => {
              event.preventDefault();
              setPage(name);
            }}>
              {name}
            </SidebarLink>
          ))}
        </SidebarGroup>
      </Sidebar>
      <Typography variant="h3" aria-live="polite">{page}</Typography>
    </div>
  );
}
