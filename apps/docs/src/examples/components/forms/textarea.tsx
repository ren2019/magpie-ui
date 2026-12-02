import { useId, useState } from "react";
import { Field, FieldDescription, FieldLabel, Textarea } from "@magpie-ui/react";

export default function TextareaExample() {
  const id = useId();
  const [notes, setNotes] = useState("");
  return (
    <Field style={{ maxWidth: "22rem" }}>
      <FieldLabel htmlFor={id}>Workspace notes</FieldLabel>
      <Textarea
        id={id}
        value={notes}
        rows={3}
        maxLength={160}
        placeholder="Add context for your team."
        aria-describedby={`${id}-count`}
        onChange={(event) => setNotes(event.currentTarget.value)}
      />
      <FieldDescription id={`${id}-count`}>{notes.length} of 160 characters</FieldDescription>
    </Field>
  );
}
