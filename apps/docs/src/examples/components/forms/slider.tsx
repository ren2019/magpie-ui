import { useState } from "react";
import { Field, FieldDescription, Slider } from "@magpie-ui/react";

export default function SliderExample() {
  const [range, setRange] = useState([20, 80]);
  return (
    <Field style={{ maxWidth: "18rem" }}>
      <Slider
        aria-label="Target utilization range"
        thumbLabels={["Minimum utilization", "Maximum utilization"]}
        value={range}
        onValueChange={setRange}
        min={0}
        max={100}
        step={5}
        minStepsBetweenThumbs={1}
      />
      <FieldDescription>Target utilization {range[0]}% to {range[1]}%</FieldDescription>
    </Field>
  );
}
