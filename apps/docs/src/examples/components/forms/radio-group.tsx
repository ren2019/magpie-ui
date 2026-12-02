import { useId } from "react";
import { Field, FieldLabel, RadioGroup, RadioGroupItem } from "@magpie-ui/react";

export default function RadioGroupExample() {
  const id = useId();
  return (
    <RadioGroup defaultValue="weekly" aria-label="Email digest schedule">
      <Field orientation="horizontal">
        <RadioGroupItem id={`${id}-daily`} value="daily" />
        <FieldLabel htmlFor={`${id}-daily`}>Daily</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id={`${id}-weekly`} value="weekly" />
        <FieldLabel htmlFor={`${id}-weekly`}>Weekly</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id={`${id}-off`} value="off" />
        <FieldLabel htmlFor={`${id}-off`}>Off</FieldLabel>
      </Field>
    </RadioGroup>
  );
}
