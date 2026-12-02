import { useId, useState } from "react";
import { Field, FieldDescription, FieldLabel, InputOTP } from "@magpie-ui/react";

export default function InputOTPExample() {
  const id = useId();
  const [code, setCode] = useState("");
  return (
    <Field>
      <FieldLabel htmlFor={id}>Verification code</FieldLabel>
      <InputOTP
        id={id}
        aria-describedby={`${id}-hint`}
        length={6}
        value={code}
        onValueChange={setCode}
      />
      <FieldDescription id={`${id}-hint`} role="status">{code.length} of 6 digits entered</FieldDescription>
    </Field>
  );
}
