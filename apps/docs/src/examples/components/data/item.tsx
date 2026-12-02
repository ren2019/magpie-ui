import { useState } from "react";
import { Button, Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@magpie-ui/react";

export default function ItemExample() {
  const [pinned, setPinned] = useState(false);

  return (
    <Item>
      <ItemContent>
        <ItemTitle>Weekly activity</ItemTitle>
        <ItemDescription>Workspace report for 3 projects</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline" aria-pressed={pinned} onClick={() => setPinned(!pinned)}>
          {pinned ? "Unpin report" : "Pin report"}
        </Button>
      </ItemActions>
    </Item>
  );
}
