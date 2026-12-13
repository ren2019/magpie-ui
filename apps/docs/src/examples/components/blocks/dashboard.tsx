import { useState } from "react";
import { DashboardBlock } from "@magpie-ui/react/blocks";

const reports = [
  { id: "requests", label: "Requests", values: [340, 420, 520, 310], unit: "calls", detail: "Most requests came from Studio." },
  { id: "sessions", label: "Sessions", values: [26, 34, 28, 32], unit: "sessions", detail: "12 returning users this week." },
  { id: "context", label: "Context", values: [18, 23, 14, 20], unit: "k tokens", detail: "The largest input was a design brief." },
].map(({ id, label, values, unit, detail }) => ({
  id, label, detail,
  metrics: [
    { label: "Total", value: String(values.reduce((sum, value) => sum + value, 0)), note: unit },
    { label: "Daily peak", value: String(Math.max(...values)), note: unit },
  ],
  points: values.map((value, day) => ({ label: ["Mon", "Tue", "Wed", "Thu"][day]!, value })),
}));

export default function DashboardExample() {
  const [report, setReport] = useState("requests");
  return <DashboardBlock reports={reports} activeId={report} onSelect={setReport} />;
}
