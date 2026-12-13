import { useState } from "react";
import { FormBlock } from "@magpie-ui/react/blocks";

export default function FormExample() {
  const [values, save] = useState<Record<string, string>>({ name: "Studio", limit: "10" });
  return <>
    <FormBlock title="Workspace" values={values} onSave={save} fields={[
      { name: "name", label: "Name", required: true, validate: name =>
        name.trim().length < 2 ? "Use at least two characters." : undefined },
      { name: "limit", label: "Daily limit", type: "number", advanced: true,
        validate: value => Number(value) > 0 ? undefined : "Enter a positive limit." },
    ]} />
    <p>Saved workspace · {values.name} · {values.limit} per day</p>
  </>;
}
