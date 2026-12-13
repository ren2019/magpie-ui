import { useState } from "react";
import type { ReactNode } from "react";
import { Button, Chart, CodeBlock, NativeSelect, Trace } from "../index.js";
import type { TraceStep } from "../index.js";

export interface DashboardReport {
  id: string;
  label: string;
  metrics: readonly { label: string; value: string; note: string }[];
  points: readonly { label: string; value: number }[];
  detail: ReactNode;
}

export interface DashboardBlockProps {
  reports: readonly DashboardReport[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function DashboardBlock({ reports, activeId, onSelect }: DashboardBlockProps) {
  const report = reports.find(entry => entry.id === activeId);
  if (!report) return <p role="status">No report available.</p>;
  return <div className="mp-block">
    <div className="mp-block-row"><strong>Overview</strong>
      <NativeSelect value={activeId} aria-label="Report" onChange={event => onSelect(event.target.value)}>
        {reports.map(entry => <option value={entry.id} key={entry.id}>{entry.label}</option>)}
      </NativeSelect>
    </div>
    <div className="mp-block-grid">
      {report.metrics.map(metric => <div key={metric.label} className="mp-block-box">
        <small>{metric.label}</small><strong className="mp-block-metric">{metric.value}</strong><span>{metric.note}</span>
      </div>)}
    </div>
    <div className="mp-block-box">
      <Chart label={report.label} palette="color-vision-friendly" series={[{ key: "value", label: report.label }]}
        data={report.points.map(({ label, value }) => ({ label, values: { value } }))} />
      {report.detail}
    </div>
  </div>;
}

export interface TraceViewerBlockProps {
  title: string;
  steps: readonly TraceStep[];
  response: ReactNode;
  events: string;
  raw: string;
  comparison?: { before: string; after: string };
  onRetry?: () => void;
}

export function TraceViewerBlock({ title, steps, response, events, raw, comparison, onRetry }: TraceViewerBlockProps) {
  const [view, setView] = useState("Steps");
  const modes = ["Steps", "Response", "Events", "Raw", ...(comparison ? ["Compare"] : [])];
  const current = modes.includes(view) ? view : "Steps";
  return <div className="mp-block">
    <div className="mp-block-row">
      <strong>{title}</strong>
      {onRetry && <Button size="sm" variant="outline" onClick={onRetry}>Retry</Button>}
    </div>
    <div role="group" aria-label="Log view" className="mp-block-tabs">
      {modes.map(mode => <Button size="sm" key={mode} variant="ghost" aria-pressed={current === mode}
        onClick={() => setView(mode)}>{mode}</Button>)}
    </div>
    {current === "Steps" && <Trace steps={steps} aria-label={title} />}
    {current === "Response" && <article>{response}</article>}
    {current === "Events" && <CodeBlock code={events} filename="Events" wrap />}
    {current === "Raw" && <CodeBlock code={raw} filename="Raw" wrap />}
    {current === "Compare" && comparison && <div className="mp-block-grid">
      <CodeBlock code={comparison.before} filename="Before" wrap />
      <CodeBlock code={comparison.after} filename="After" wrap />
    </div>}
  </div>;
}
