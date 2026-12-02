import { useId, useState } from "react";
import { Checkbox, Field, FieldLabel, FieldLegend, FieldSet } from "@magpie-ui/react";

const channels = ["Desktop", "Email"];

export default function CheckboxExample() {
  const id = useId();
  const [checked, setChecked] = useState<string[]>(["Desktop"]);

  return (
    <FieldSet style={{ maxWidth: "16rem" }}>
      <FieldLegend>Notification channels</FieldLegend>
      <Field orientation="horizontal">
        <Checkbox
          id={id}
          checked={checked.length === channels.length || (checked.length > 0 && "indeterminate")}
          onCheckedChange={(next) => setChecked(next ? channels : [])}
        />
        <FieldLabel htmlFor={id}>All channels</FieldLabel>
      </Field>
      {channels.map((channel, index) => (
        <Field orientation="horizontal" key={channel} style={{ marginInlineStart: 14 }}>
          <Checkbox
            id={`${id}-${index}`}
            checked={checked.includes(channel)}
            onCheckedChange={(next) => setChecked(next ? [...checked, channel] : checked.filter((item) => item !== channel))}
          />
          <FieldLabel htmlFor={`${id}-${index}`}>{channel}</FieldLabel>
        </Field>
      ))}
    </FieldSet>
  );
}
