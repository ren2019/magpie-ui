import { useState } from "react";
import { Resizable, Typography } from "@magpie-ui/react";

export default function ResizableExample() {
  const [size, setSize] = useState(38);

  return (
    <Resizable
      handleLabel="Resize note list"
      value={size}
      min={25}
      max={70}
      onValueChange={setSize}
      style={{ width: "100%", maxWidth: "24rem", minHeight: "6.5rem" }}
      first={<div style={{ padding: 8 }}><Typography variant="small">Notes</Typography></div>}
      second={<div style={{ padding: 8 }}><Typography variant="p">Release notes</Typography></div>}
    />
  );
}
