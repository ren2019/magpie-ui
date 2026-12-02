import { useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Progress as RadixProgress, Toast as RadixToast } from "radix-ui";
import { Button, Input, Label } from "./basics.js";
import { classNames } from "./class-name.js";

export function Table({ className, ...props }: ComponentProps<"table">) {
  return <div className="mp-table-frame"><table className={classNames("mp-table", className)} {...props} /></div>;
}

export function TableHeader(props: ComponentProps<"thead">) { return <thead {...props} />; }
export function TableBody(props: ComponentProps<"tbody">) { return <tbody {...props} />; }
export function TableFooter(props: ComponentProps<"tfoot">) { return <tfoot {...props} />; }
export function TableRow(props: ComponentProps<"tr">) { return <tr {...props} />; }

export function TableHead({ scope = "col", ...props }: ComponentProps<"th">) {
  return <th scope={scope} {...props} />;
}

export function TableCell(props: ComponentProps<"td">) { return <td {...props} />; }
export function TableCaption(props: ComponentProps<"caption">) { return <caption {...props} />; }

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
}

export function Pagination({ page, pageCount, onPageChange, label = "Pagination" }: PaginationProps) {
  const last = Math.max(1, pageCount);
  const current = Math.min(last, Math.max(1, page));
  const pages = last <= 5
    ? Array.from({ length: last }, (_, index) => index + 1)
    : [...new Set([1, current - 1, current, current + 1, last])].filter((number) => number >= 1 && number <= last);

  return (
    <nav className="mp-pagination" aria-label={label}>
      <Button size="sm" variant="outline" disabled={current === 1} onClick={() => onPageChange(current - 1)}>
        Previous
      </Button>
      {pages.map((number, index) => (
        <span className="mp-pagination-entry" key={number}>
          {number - (pages[index - 1] ?? number) > 1 && <span aria-hidden="true">…</span>}
          <Button size="sm" variant={number === current ? "secondary" : "ghost"} aria-label={`Page ${number}`}
            aria-current={number === current ? "page" : undefined} onClick={() => onPageChange(number)}>
            {number}
          </Button>
        </span>
      ))}
      <Button size="sm" variant="outline" disabled={current === last} onClick={() => onPageChange(current + 1)}>
        Next
      </Button>
    </nav>
  );
}

export type DataTableColumn<Row> = {
  id: string;
  header: string;
  cell: (row: Row) => ReactNode;
  compare?: (left: Row, right: Row) => number;
};

export type DataTableProps<Row> = {
  label: string;
  rows: readonly Row[];
  columns: readonly DataTableColumn<Row>[];
  getRowId: (row: Row) => string;
  pageSize?: number;
  filter?: { label: string; matches: (row: Row, query: string) => boolean };
  selection?: {
    ids: ReadonlySet<string>;
    getLabel: (row: Row) => string;
    onChange: (ids: Set<string>) => void;
  };
};

type Sort = { column: string; direction: "ascending" | "descending" };

export function DataTable<Row>({ label, rows, columns, getRowId, filter, selection, pageSize = 5 }: DataTableProps<Row>) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<Sort>();
  const filterId = useId();
  const sortable = sort && columns.find((column) => column.id === sort.column)?.compare;
  const filtered = filter && query.trim()
    ? rows.filter((row) => filter.matches(row, query.trim()))
    : rows;
  const sorted = sort && sortable
    ? [...filtered].sort((left, right) => (sort.direction === "ascending" ? 1 : -1) * sortable(left, right))
    : filtered;
  const perPage = Number.isFinite(pageSize) ? Math.max(Math.trunc(pageSize), 1) : 5;
  const pages = Math.max(1, Math.ceil(sorted.length / perPage));
  const current = Math.min(page, pages);
  const visible = sorted.slice((current - 1) * perPage, current * perPage);
  const visibleIds = visible.map(getRowId);
  const visibleSelections = selection ? visibleIds.filter((id) => selection.ids.has(id)).length : 0;
  const pageChecked = visibleIds.length > 0 && visibleSelections === visibleIds.length;

  function changeSelection(ids: readonly string[], checked: boolean) {
    if (!selection) return;
    const next = new Set(selection.ids);
    for (const id of ids) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    selection.onChange(next);
  }

  function sortBy(column: string) {
    const direction = sort?.column === column && sort.direction === "ascending" ? "descending" : "ascending";
    setSort({ column, direction });
    setPage(1);
  }

  return (
    <div className="mp-data-table">
      {(filter || selection) && <div className="mp-data-toolbar">
        {filter && <div className="mp-data-filter">
          <Label htmlFor={filterId}>{filter.label}</Label>
          <Input id={filterId} type="search" value={query} onChange={(event) => { setQuery(event.currentTarget.value); setPage(1); }} />
        </div>}
        {selection && <span role="status" className="mp-data-selection">{selection.ids.size} selected</span>}
      </div>}
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            {selection && <TableHead className="mp-table-selection">
              <input
                type="checkbox"
                aria-label="Select page"
                ref={(checkbox) => {
                  if (checkbox) checkbox.indeterminate = visibleSelections > 0 && !pageChecked;
                }}
                checked={pageChecked}
                disabled={visibleIds.length === 0}
                onChange={(event) => changeSelection(visibleIds, event.currentTarget.checked)}
              />
            </TableHead>}
            {columns.map((column) => (
              <TableHead key={column.id} aria-sort={sort?.column === column.id ? sort.direction : undefined}>
                {column.compare
                  ? <Button size="sm" variant="ghost" onClick={() => sortBy(column.id)}>
                    {column.header}
                    <span aria-hidden="true">{sort?.column === column.id ? sort.direction === "ascending" ? "↑" : "↓" : "↕"}</span>
                  </Button>
                  : column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row) => {
            const id = getRowId(row);
            const selected = selection?.ids.has(id) ?? false;
            return (
              <TableRow key={id} data-selected={selected || undefined}>
                {selection && <TableCell className="mp-table-selection">
                  <input type="checkbox" aria-label={selection.getLabel(row)} checked={selected}
                    onChange={(event) => changeSelection([id], event.currentTarget.checked)} />
                </TableCell>}
                {columns.map((column) => <TableCell key={column.id}>{column.cell(row)}</TableCell>)}
              </TableRow>
            );
          })}
          {visible.length === 0 && <TableRow>
            <TableCell colSpan={Math.max(columns.length + Number(Boolean(selection)), 1)}>No matching records.</TableCell>
          </TableRow>}
        </TableBody>
      </Table>
      {pages > 1 && <Pagination page={current} pageCount={pages} onPageChange={setPage} label={`${label} pagination`} />}
    </div>
  );
}

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div aria-hidden="true" className={classNames("mp-skeleton", className)} {...props} />;
}

export function Spinner({ label = "Loading", className, ...props }: ComponentProps<"span"> & { label?: string }) {
  return <span role="status" aria-label={label} className={classNames("mp-spinner", className)} {...props} />;
}

export function Empty({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-empty", className)} {...props} />;
}
export function EmptyTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={classNames("mp-feedback-title", className)} {...props} />;
}
export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={classNames("mp-feedback-description", className)} {...props} />;
}

export function Alert({ variant = "default", className, ...props }: ComponentProps<"div"> & {
  variant?: "default" | "destructive";
}) {
  return <div role="alert" className={classNames("mp-alert", `mp-alert--${variant}`, className)} {...props} />;
}
export const AlertTitle = EmptyTitle;
export const AlertDescription = EmptyDescription;

export const ToastProvider = RadixToast.Provider;
export const ToastAction = RadixToast.Action;

export function Toast({ className, ...props }: ComponentProps<typeof RadixToast.Root>) {
  return <RadixToast.Root className={classNames("mp-toast", className)} {...props} />;
}

export function ToastTitle({ className, ...props }: ComponentProps<typeof RadixToast.Title>) {
  return <RadixToast.Title className={classNames("mp-feedback-title", className)} {...props} />;
}

export function ToastDescription({ className, ...props }: ComponentProps<typeof RadixToast.Description>) {
  return <RadixToast.Description className={classNames("mp-feedback-description", className)} {...props} />;
}

export function ToastClose({ className, ...props }: ComponentProps<typeof RadixToast.Close>) {
  return <RadixToast.Close className={classNames("mp-toast-close", className)} {...props} />;
}

export function ToastViewport({ className, ...props }: ComponentProps<typeof RadixToast.Viewport>) {
  return <RadixToast.Viewport className={classNames("mp-toast-viewport", className)} {...props} />;
}

export function ButtonGroup({ orientation = "horizontal", className, ...props }: ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
}) {
  return <div role="group" data-orientation={orientation} className={classNames("mp-button-group", className)} {...props} />;
}

export function Progress({ value, max = 100, className, ...props }: ComponentProps<typeof RadixProgress.Root>) {
  const total = Number.isFinite(max) && max > 0 ? max : 100;
  const current = typeof value === "number" && Number.isFinite(value) ? Math.min(total, Math.max(value, 0)) : null;
  return (
    <RadixProgress.Root value={current} max={total} className={classNames("mp-progress", className)} {...props}>
      <RadixProgress.Indicator className="mp-progress-indicator" style={current === null ? undefined : { inlineSize: `${current / total * 100}%` }} />
    </RadixProgress.Root>
  );
}

export function Item({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-item", className)} {...props} />;
}
export function ItemContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-item-content", className)} {...props} />;
}
export const ItemTitle = EmptyTitle;
export const ItemDescription = EmptyDescription;
export function ItemActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-item-actions", className)} {...props} />;
}

export type ChartSeries<Key extends string> = { key: Key; label: string };
export type ChartPoint<Key extends string> = { label: string; values: Readonly<Record<Key, number>> };

export type ChartProps<Key extends string> = {
  label: string;
  series: readonly ChartSeries<Key>[];
  data: readonly ChartPoint<Key>[];
  palette?: "default" | "color-vision-friendly";
  formatValue?: (value: number) => string;
};

function barValue(value: number) {
  return Number.isFinite(value) ? Math.max(value, 0) : 0;
}

export function Chart<Key extends string>({ label, series, data, palette = "default", formatValue = String }: ChartProps<Key>) {
  const caption = useId();
  const max = Math.max(1, ...data.flatMap((point) => series.map(({ key }) => barValue(point.values[key]))));

  return (
    <figure className="mp-chart" data-palette={palette} aria-labelledby={caption}>
      <figcaption id={caption}>{label}</figcaption>
      <ul className="mp-chart-legend" aria-label="Series">
        {series.map(({ key, label: seriesLabel }, index) => (
          <li key={key} data-series={index % 6}><i className="mp-chart-mark" aria-hidden="true" />{seriesLabel}</li>
        ))}
      </ul>
      <ul className="mp-chart-groups">
        {data.map((point) => (
          <li key={point.label} className="mp-chart-group">
            <strong>{point.label}</strong>
            <ul>
              {series.map(({ key, label: seriesLabel }, index) => (
                <li key={key} className="mp-chart-value" data-series={index % 6}>
                  <span>{seriesLabel}</span>
                  <span className="mp-chart-track" aria-hidden="true"><i className="mp-chart-mark" style={{ inlineSize: `${barValue(point.values[key]) / max * 100}%` }} /></span>
                  <span>{formatValue(barValue(point.values[key]))}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </figure>
  );
}
