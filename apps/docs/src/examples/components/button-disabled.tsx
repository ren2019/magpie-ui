import { Button } from "@magpie-ui/react";

export default function ButtonDisabledExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Button>Continue</Button>
      <Button disabled>Unavailable</Button>
    </div>
  );
}
