import { useState } from "react";
import { Bubble, BubbleActions, BubbleContent, Button } from "@magpie-ui/react";

export default function BubbleExample() {
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Bubble>
        <BubbleContent>Share the summary with the design team.</BubbleContent>
        <BubbleActions>
          <Button size="sm" variant={saved ? "secondary" : "ghost"} aria-pressed={saved} onClick={() => setSaved(!saved)}>
            Save message
          </Button>
        </BubbleActions>
      </Bubble>
      <Bubble variant="outline"><BubbleContent>Summary is ready to review.</BubbleContent></Bubble>
    </div>
  );
}
