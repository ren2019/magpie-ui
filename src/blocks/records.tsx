import { useState } from "react";
import type { ReactNode } from "react";
import { Badge, Button, DataTable, Input, NativeSelect } from "../index.js";
import type { DataTableColumn } from "../index.js";

export interface DataTableBlockProps<Row> {
  label: string;
  rows: readonly Row[];
  columns: readonly DataTableColumn<Row>[];
  getRowId: (row: Row) => string;
  getLabel: (row: Row) => string;
  renderDetail: (row: Row) => ReactNode;
  actionLabel: string;
  onApply: (ids: ReadonlySet<string>) => void;
  pageSize?: number;
}

export function DataTableBlock<Row>(props: DataTableBlockProps<Row>) {
  const { rows, label, columns, getRowId, getLabel, actionLabel, pageSize, onApply, renderDetail } = props;
  const [ids, setIds] = useState(new Set<string>());
  const [open, setOpen] = useState<string>();
  const detail = rows.find(row => getRowId(row) === open);
  const selected = new Set(rows.map(getRowId).filter(id => ids.has(id)));
  return <div className="mp-block">
    <div className="mp-block-row"><strong>{label}</strong>
      <Button size="sm" disabled={!selected.size} onClick={() => { onApply(selected); setIds(new Set()); }}>
        {actionLabel}
      </Button>
    </div>
    <DataTable label={label} rows={rows} getRowId={getRowId} pageSize={pageSize}
      selection={{ ids: selected, onChange: setIds, getLabel: row => "Select " + getLabel(row) }}
      filter={{ label: "Search", matches: (row, query) => getLabel(row).toLowerCase().includes(query.toLowerCase()) }}
      columns={[...columns, { id: "mp-detail", header: "Details", cell: row =>
        <Button variant="ghost" size="sm" aria-label={"Details for " + getLabel(row)}
          aria-expanded={open === getRowId(row)}
          onClick={() => setOpen(open === getRowId(row) ? undefined : getRowId(row))}>
          {open === getRowId(row) ? "Hide" : "View"}
        </Button> }]} />
    {detail && <aside className="mp-block-box" aria-label="Record details">{renderDetail(detail)}</aside>}
  </div>;
}

export interface BoardColumn {
  id: string;
  label: string;
}

export interface BoardItem {
  id: string;
  title: string;
  columnId: string;
}

export interface KanbanBlockProps<Item extends BoardItem> {
  columns: readonly BoardColumn[];
  items: readonly Item[];
  renderCard: (item: Item) => ReactNode;
  onMove: (item: Item, columnId: string, beforeId: string | null) => void;
}

export function KanbanBlock<Item extends BoardItem>({ columns, items, renderCard, onMove }: KanbanBlockProps<Item>) {
  return <div className="mp-block">
    <div className="mp-block-board">
      {columns.map(column => {
        const cards = items.filter(item => item.columnId === column.id);
        return <section key={column.id} aria-label={column.label} className="mp-block-lane">
          <div className="mp-block-row"><strong>{column.label}</strong><Badge variant="secondary">{cards.length}</Badge></div>
          {cards.map((item, index) => <article key={item.id} aria-label={item.title} className="mp-block-box">
            {renderCard(item)}
            <div className="mp-block-move">
              <NativeSelect aria-label={"Move " + item.title} value={column.id}
                onChange={event => onMove(item, event.target.value, null)}>
                {columns.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
              </NativeSelect>
              <Button size="sm" variant="ghost" aria-label={"Move up " + item.title} disabled={!index}
                onClick={() => onMove(item, column.id, cards[index - 1].id)}>↑</Button>
              <Button size="sm" variant="ghost" aria-label={"Move down " + item.title} disabled={index === cards.length - 1}
                onClick={() => onMove(item, column.id, cards[index + 2]?.id ?? null)}>↓</Button>
            </div>
          </article>)}
          {!cards.length && <small>No cards</small>}
        </section>;
      })}
    </div>
  </div>;
}

export type RecordView = "Table" | "Cards" | "Board";
export interface RecordViewsBlockProps<Item extends BoardItem> {
  items: readonly Item[];
  columns: readonly BoardColumn[];
  selected: ReadonlySet<string>;
  onSelectionChange: (ids: Set<string>) => void;
  renderSummary: (item: Item) => ReactNode;
}

export function RecordViewsBlock<Item extends BoardItem>(props: RecordViewsBlockProps<Item>) {
  const { items, columns, selected, onSelectionChange, renderSummary } = props;
  const [view, setView] = useState<RecordView>("Table");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const matches = items.filter(item => (!filter || item.columnId === filter)
    && item.title.toLowerCase().includes(query.trim().toLowerCase()));
  const status = (item: Item) => columns.find(column => column.id === item.columnId)?.label;
  const card = (item: Item) => <article key={item.id} className="mp-block-box" data-selected={selected.has(item.id)}>
    <label className="mp-block-check">
      <input type="checkbox" aria-label={"Select " + item.title} checked={selected.has(item.id)}
        onChange={event => {
          const next = new Set(selected);
          if (event.target.checked) next.add(item.id);
          else next.delete(item.id);
          onSelectionChange(next);
        }} />
      <strong>{item.title}</strong>
    </label>
    {renderSummary(item)}
    {view === "Cards" && <Badge variant="secondary">{status(item)}</Badge>}
  </article>;
  return <div className="mp-block">
    <div className="mp-block-row">
      <div className="mp-block-tabs" role="group" aria-label="View">
        {(["Table", "Cards", "Board"] as const).map(mode =>
          <Button size="sm" key={mode} variant="ghost" aria-pressed={view === mode} onClick={() => setView(mode)}>{mode}</Button>)}
      </div>
      {view !== "Table" && <span role="status">{selected.size} selected</span>}
    </div>
    <div className="mp-block-row">
      <Input aria-label="Search records" placeholder="Search records" type="search" value={query}
        onChange={event => setQuery(event.target.value)} />
      <NativeSelect aria-label="Filter status" value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="">All statuses</option>
        {columns.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
      </NativeSelect>
    </div>
    {view === "Table" ? <DataTable label="Records" rows={matches} getRowId={item => item.id}
      selection={{ ids: selected, onChange: onSelectionChange, getLabel: item => "Select " + item.title }}
      columns={[
        { id: "title", header: "Name", cell: item => item.title },
        { id: "summary", header: "Details", cell: renderSummary },
        { id: "status", header: "Status", cell: status },
      ]} /> : !matches.length ? <p role="status">No matching records.</p>
      : view === "Cards" ? <div className="mp-block-grid">{matches.map(card)}</div>
      : <div className="mp-block-board">
        {columns.filter(c => !filter || c.id === filter).map(c =>
          <section key={c.id} className="mp-block-lane" aria-label={c.label}>
            <strong>{c.label}</strong>{matches.filter(item => item.columnId === c.id).map(card)}
          </section>)}
      </div>}
  </div>;
}
