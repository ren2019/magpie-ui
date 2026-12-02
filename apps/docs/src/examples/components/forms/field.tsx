import { useId, useState } from "react";
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@magpie-ui/react";

export default function FieldExample() {
  const id = useId();
  const [slug, setSlug] = useState("my workspace");
  const invalid = !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  return (
    <Field invalid={invalid} style={{ maxWidth: "19rem" }}>
      <FieldLabel htmlFor={id}>Workspace slug</FieldLabel>
      <Input
        id={id}
        value={slug}
        aria-invalid={invalid}
        aria-describedby={`${id}-hint${invalid ? ` ${id}-error` : ""}`}
        onChange={(event) => setSlug(event.currentTarget.value)}
      />
      <FieldDescription id={`${id}-hint`}>The last part of your workspace URL.</FieldDescription>
      {invalid && <FieldError id={`${id}-error`}>Use lowercase letters, numbers, and hyphens.</FieldError>}
    </Field>
  );
}
