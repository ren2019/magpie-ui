import { useId, useState } from "react";
import { Combobox, Field, FieldDescription, FieldLabel } from "@magpie-ui/react";

const options = [
  { value: "engineering", label: "Engineering" },
  { value: "operations", label: "Operations" },
  { value: "product", label: "Product" },
  { value: "support", label: "Customer support" },
  { value: "archived", label: "Archived teams", disabled: true },
];

export default function ComboboxExample() {
  const id = useId();
  const [value, setValue] = useState<string | null>(null);
  return (
    <Field style={{ maxWidth: "18rem" }}>
      <FieldLabel htmlFor={id}>Workspace team</FieldLabel>
      <Combobox
        id={id}
        options={options}
        placeholder="Search teams"
        value={value}
        onValueChange={setValue}
      />
      <FieldDescription role="status">
        {options.find((option) => option.value === value)?.label ?? "No team selected"}
      </FieldDescription>
    </Field>
  );
}
