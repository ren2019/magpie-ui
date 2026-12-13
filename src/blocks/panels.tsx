import { useState } from "react";
import type { ReactNode } from "react";
import { Badge, Button, Input, NativeSelect, Resizable } from "../index.js";

export interface PanelItem {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  content: ReactNode;
}

export interface SidebarBlockProps {
  items: readonly PanelItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  width?: number;
  onWidthChange?: (percent: number) => void;
  title: string;
}

function PanelList({ items, activeId, onNavigate, title }: SidebarBlockProps) {
  const groups = [...new Set(items.map(item => item.group))];
  return <nav className="mp-block-nav" aria-label={title}>
    {groups.map(group => <div key={group ?? ""}>
      {group && <small>{group}</small>}
      {items.filter(item => item.group === group).map(item =>
        <Button key={item.id} variant="ghost" aria-current={item.id === activeId ? "page" : undefined}
          onClick={() => onNavigate(item.id)}>{item.icon}{item.label}</Button>)}
    </div>)}
  </nav>;
}

export function SidebarBlock(props: SidebarBlockProps) {
  const active = props.items.find(item => item.id === props.activeId);
  return <div className="mp-block">
    <Resizable className="mp-block-split" handleLabel="Resize sidebar" min={22} max={50} defaultValue={32}
      value={props.width} onValueChange={props.onWidthChange}
      first={<PanelList {...props} />}
      second={<section className="mp-block-pane"><h3>{active?.label ?? props.title}</h3>
        {active?.content ?? "Choose a section."}</section>} />
  </div>;
}

export function SettingsBlock(props: SidebarBlockProps) {
  const [search, setSearch] = useState("");
  const matches = props.items.filter(item =>
    [item.label, item.group].join(" ").toLowerCase().includes(search.toLowerCase().trim()));
  const activeId = matches.find(item => item.id === props.activeId)?.id ?? matches[0]?.id;
  return <div className="mp-block">
    <div className="mp-block-row"><strong>{props.title}</strong>
      <Input type="search" aria-label="Search settings" placeholder="Search settings"
        value={search} onChange={event => setSearch(event.target.value)} /></div>
    {activeId === undefined ? <p role="status">No matching settings.</p>
      : <SidebarBlock {...props} items={matches} activeId={activeId} />}
  </div>;
}

export interface DocumentItem extends Omit<PanelItem, "content"> {
  versions: readonly { label: string; content: ReactNode }[];
}

export interface ListDetailBlockProps {
  items: readonly DocumentItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  onShare: (id: string, version: string) => void;
}

function Reader({ item, onShare }: { item: DocumentItem; onShare: ListDetailBlockProps["onShare"] }) {
  const [index, setIndex] = useState(0);
  const version = item.versions[index] ?? item.versions[0];
  if (!version) return <p>No versions available.</p>;
  return <>
    <div className="mp-block-row">
      <NativeSelect aria-label="Version" value={item.versions.indexOf(version)}
        onChange={event => setIndex(Number(event.target.value))}>
        {item.versions.map((entry, i) => <option key={entry.label} value={i}>{entry.label}</option>)}
      </NativeSelect>
      <Button size="sm" variant="outline" onClick={() => onShare(item.id, version.label)}>Share</Button>
    </div>
    <article>{version.content}</article>
  </>;
}

export function ListDetailBlock({ items, selectedId, onSelect, onShare }: ListDetailBlockProps) {
  return <SidebarBlock title="Documents" activeId={selectedId} onNavigate={onSelect}
    items={items.map(item => ({ ...item, content: <Reader key={item.id} item={item} onShare={onShare} /> }))} />;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  description: string;
  installed: boolean;
  icon?: ReactNode;
}

export interface CatalogBlockProps {
  items: readonly CatalogItem[];
  onInstallChange: (id: string, installed: boolean) => void;
}

export function CatalogBlock({ items, onInstallChange }: CatalogBlockProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const matches = items.filter(item => (!category || item.category === category)
    && item.name.toLowerCase().includes(search.trim().toLowerCase()));
  return <div className="mp-block">
    <div className="mp-block-row">
      <Input type="search" aria-label="Search catalog" placeholder="Search catalog" value={search}
        onChange={event => setSearch(event.target.value)} />
      <NativeSelect aria-label="Category" value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {[...new Set(items.map(item => item.category))].map(name => <option key={name}>{name}</option>)}
      </NativeSelect>
    </div>
    <div className="mp-block-grid">
      {matches.map(item => <article className="mp-block-box" key={item.id}>
        <div className="mp-block-row">{item.icon}<strong>{item.name}</strong><Badge variant="secondary">{item.category}</Badge></div>
        <details><summary>Details</summary><p>{item.description}</p></details>
        <Button size="sm" variant={item.installed ? "outline" : "default"}
          aria-label={(item.installed ? "Remove " : "Install ") + item.name}
          onClick={() => onInstallChange(item.id, !item.installed)}>{item.installed ? "Remove" : "Install"}</Button>
      </article>)}
    </div>
    {!matches.length && <p role="status">No matching items.</p>}
  </div>;
}
