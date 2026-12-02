import { useState } from "react";
import { Button, Chart } from "@magpie-ui/react";
import type { ChartPoint, ChartSeries } from "@magpie-ui/react";

type Result = "completed" | "retried";
const series: ChartSeries<Result>[] = [
  { key: "completed", label: "Completed" },
  { key: "retried", label: "Retried" },
];
const data: ChartPoint<Result>[] = [
  { label: "Monday", values: { completed: 24, retried: 6 } },
  { label: "Tuesday", values: { completed: 32, retried: 4 } },
  { label: "Wednesday", values: { completed: 18, retried: 12 } },
];

export default function ChartExample() {
  const [colorVisionFriendly, setColorVisionFriendly] = useState(true);

  return (
    <div style={{ display: "grid", gap: 9, justifyItems: "start" }}>
      <Chart label="Jobs by day" series={series} data={data}
        palette={colorVisionFriendly ? "color-vision-friendly" : "default"} />
      <Button size="sm" variant="outline" aria-pressed={colorVisionFriendly}
        onClick={() => setColorVisionFriendly(!colorVisionFriendly)}>
        Color-vision-friendly palette
      </Button>
    </div>
  );
}
