import { useId, useState } from "react";
import { DatePicker, Field, FieldDescription, FieldLabel } from "@magpie-ui/react";
import type { CalendarDate } from "@magpie-ui/react";

export default function DatePickerExample() {
  const id = useId();
  const [date, setDate] = useState<CalendarDate | null>("2026-06-15");

  return (
    <Field style={{ maxWidth: "18rem" }}>
      <FieldLabel htmlFor={id}>Due date</FieldLabel>
      <DatePicker id={id} calendarLabel="Choose due date" value={date} onValueChange={setDate} />
      <FieldDescription role="status">{date ? `Due ${date}` : "No due date"}</FieldDescription>
    </Field>
  );
}
