import { useId, useState } from "react";
import { Input, Label } from "@magpie-ui/react";

export default function InputStatesExample() {
  const email = useId();
  const id = useId();
  const [invalid, setInvalid] = useState(true);

  return (
    <div style={{ display: "grid", gap: 6, width: "min(100%, 17rem)" }}>
      <Label htmlFor={email}>Email address</Label>
      <Input
        id={email}
        type="email"
        defaultValue="name"
        aria-invalid={invalid}
        aria-describedby={invalid ? `${email}-error` : undefined}
        onChange={(event) => setInvalid(event.currentTarget.validity.typeMismatch)}
      />
      {invalid && (
        <span id={`${email}-error`} style={{ color: "var(--destructive)" }}>
          Enter a complete email address.
        </span>
      )}
      <Label htmlFor={id}>Account ID</Label>
      <Input id={id} value="workspace-42" readOnly />
    </div>
  );
}
