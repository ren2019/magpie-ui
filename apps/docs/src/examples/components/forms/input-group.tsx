import { useId } from "react";
import { Field, FieldLabel, InputGroup, InputGroupAddon, InputGroupInput } from "@magpie-ui/react";

export default function InputGroupExample() {
  const id = useId();
  return (
    <Field style={{ maxWidth: "18rem" }}>
      <FieldLabel htmlFor={id}>Retry delay in seconds</FieldLabel>
      <InputGroup>
        <InputGroupInput id={id} type="number" min={1} defaultValue={5} />
        <InputGroupAddon aria-hidden="true">sec</InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
