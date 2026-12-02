import { useState } from "react";
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList,
  NavigationMenuTrigger, Typography,
} from "@magpie-ui/react";

export default function NavigationMenuExample() {
  const [page, setPage] = useState("Overview");

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <NavigationMenu aria-label="Project navigation">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#overview" active={page === "Overview"} onSelect={(event) => {
              event.preventDefault();
              setPage("Overview");
            }} onClick={(event) => event.preventDefault()}>
              Overview
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Library</NavigationMenuTrigger>
            <NavigationMenuContent>
              {["Documents", "Templates"].map((name) => (
                <NavigationMenuLink key={name} href={`#${name.toLowerCase()}`} active={page === name} onSelect={() => {
                  setPage(name);
                }} onClick={(event) => event.preventDefault()}>
                  {name}
                </NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Typography variant="muted" aria-live="polite">{page}</Typography>
    </div>
  );
}
