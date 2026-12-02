import { useId } from "react";
import { Input, Label } from "@magpie-ui/react";

export default function LabelExample() {
  const emailId = useId();

  return (
    <div style={{ display: "grid", gap: 6, width: "min(100%, 17rem)" }}>
      <Label htmlFor={emailId}>Email address</Label>
      <Input id={emailId} type="email" placeholder="you@example.com" />
    </div>
  );
}
