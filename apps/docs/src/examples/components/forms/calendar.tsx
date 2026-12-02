import { useState } from "react";
import { Calendar, Field, FieldDescription } from "@magpie-ui/react";
import type { CalendarDate } from "@magpie-ui/react";

export default function CalendarExample() {
  const [date, setDate] = useState<CalendarDate>("2026-06-15");
  return (
    <Field style={{ maxWidth: "19rem" }}>
      <Calendar value={date} onValueChange={setDate} weekStartsOn={1} />
      <FieldDescription role="status">Selected date {date}</FieldDescription>
    </Field>
  );
}
