import { useState } from "react";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger, Typography } from "@magpie-ui/react";

export default function MenubarExample() {
  const [status, setStatus] = useState("No changes yet");

  return (
    <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
      <Menubar aria-label="Workspace menu">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setStatus("Created a note")}>New note</MenubarItem>
            <MenubarItem onSelect={() => setStatus("Saved the note")}>Save</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setStatus("List view")}>List</MenubarItem>
            <MenubarItem onSelect={() => setStatus("Grid view")}>Grid</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Typography variant="muted" role="status">{status}</Typography>
    </div>
  );
}
