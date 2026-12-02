import { useId } from "react";
import { Field, FieldLabel, NativeSelect } from "@magpie-ui/react";

export default function NativeSelectExample() {
  const id = useId();
  return (
    <Field style={{ maxWidth: "16rem" }}>
      <FieldLabel htmlFor={id}>Time zone</FieldLabel>
      <NativeSelect id={id} name="timezone" defaultValue="system">
        <option value="system">System time zone</option>
        <option value="utc">Coordinated Universal Time</option>
        <option value="local">Workspace time zone</option>
      </NativeSelect>
    </Field>
  );
}
