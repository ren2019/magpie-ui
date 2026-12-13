import {
  AppWindow, ChartColumn, Columns3, GalleryVerticalEnd, KeyRound, Library, ListFilter,
  PanelLeft, Settings2, Table2, TextCursorInput,
} from "lucide-react";
import { example } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

type BlockSpec = [
  slug: string, name: string, symbol: string, icon: ComponentDoc["icon"],
  description: string, title: string, instruction: string, rows: [string, string][],
];

const navigation: [string, string][] = [
  ["title / items", "Supply a title and panels with id, label, optional group and icon, and React content."],
  ["activeId / onNavigate(id)", "Choose a panel and handle changes in the host router or local state."],
  ["width / onWidthChange(percent)", "Optionally control and persist the sidebar width as a percentage."],
];

const specs: BlockSpec[] = [
  ["settings", "Settings", "SettingsBlock", Settings2,
    "Search preferences and edit a section beside its navigation.",
    "Workspace preferences", "Resize the sidebar, choose Notifications and reload. The URL remembers the section. Open Appearance in the main catalog for the full theme editor.", navigation],
  ["sidebar", "Sidebar", "SidebarBlock", PanelLeft,
    "Group destinations beside a resizable content pane.",
    "Studio navigation", "Use arrow keys on the divider. Narrow layouts move the destinations below the content.", navigation],
  ["dashboard", "Dashboard", "DashboardBlock", ChartColumn,
    "Compare key metrics and a breakdown for the selected report.",
    "Usage", "Switch between requests, sessions and context. The host supplies the summary and detail.", [
      ["reports", "Supply an id, label, metrics (label, value and note), chart points (label and value) and detail for each report."],
      ["activeId / onSelect(id)", "Choose a report and handle changes."],
    ]],
  ["data-table", "Data Table", "DataTableBlock", Table2,
    "Search and page through records, inspect details and apply a bulk action.",
    "Job history", "Select jobs on separate pages and star them together.", [
      ["label / rows / columns", "Provide the table name, records and DataTable column definitions. Reserve mp-detail for the details column."],
      ["getRowId(row) / getLabel(row)", "Return a stable ID and the text used for row search and selection."],
      ["pageSize / renderDetail(row)", "Set the page length and return the expanded record's content."],
      ["actionLabel / onApply(ids)", "Name the bulk action and handle a set of selected IDs, including filtered rows."],
    ]],
  ["list-detail", "List / Detail", "ListDetailBlock", Library,
    "Browse grouped documents and inspect earlier versions.",
    "Document library", "Choose a version and preview the share action. No message is sent.", [
      ["items", "Provide an id, group, label and versions with a label and content for each document."],
      ["selectedId / onSelect(id)", "Own the active document."],
      ["onShare(id, version)", "Handle sharing for the chosen version label."],
    ]],
  ["catalog", "Catalog", "CatalogBlock", GalleryVerticalEnd,
    "Filter a directory and manage installed items.",
    "Workspace plugins", "Filter by category, expand details and change the local installation state.", [
      ["items", "Provide id, name, category, description, installed and an optional icon."],
      ["onInstallChange(id, installed)", "Decide how to perform and persist an installation or removal."],
    ]],
  ["form", "Form", "FormBlock", TextCursorInput,
    "Validate a draft and preview imported values before saving.",
    "Workspace configuration", 'Try importing {"name":"Atlas","limit":"25"}. Apply the draft before saving.', [
      ["title / fields", "Supply named fields with labels and optional type, advanced, required and validate(value) returning an error or undefined."],
      ["values", "Pass saved string values keyed by field name. Import accepts only known fields and text values."],
      ["onSave(values)", "Accept a validated draft and update the saved values."],
    ]],
  ["auth", "Login / Signup", "AuthBlock", KeyRound,
    "Switch between sign-in and account creation.",
    "Local demo", "Use fictional credentials. This example makes no network requests.", [
      ["title / mode / onModeChange(mode)", "Choose login or signup and handle changes."],
      ["onSubmit(mode, email, password)", "Connect the form to the host's authentication service."],
      ["pending / message", "Disable actions during submission and show host feedback."],
    ]],
  ["kanban", "Kanban Board", "KanbanBlock", Columns3,
    "Move and reorder cards with host-defined content and workflow rules.",
    "Studio board", "Use each card’s menu to change columns or the arrows to change its position.", [
      ["columns / items", "Supply columns with id and label, plus ordered records with id, title and columnId."],
      ["renderCard(item)", "Render the card body using any additional fields."],
      ["onMove(item, columnId, beforeId)", "Insert before the specified card or append for null. The host may decline a move."],
    ]],
  ["views", "Table / Cards / Board", "RecordViewsBlock", AppWindow,
    "Keep the same search, status and selected records across three views.",
    "Project tasks", "Select Atlas review. Search for Atlas and choose Active, then switch views.", [
      ["items / columns", "Provide records with id, title and columnId and matching columns with id and label."],
      ["selected / onSelectionChange(ids)", "Store selected IDs in a Set shared across all views."],
      ["renderSummary(item)", "Render the same secondary information in every view."],
    ]],
  ["trace", "Trace / Log Viewer", "TraceViewerBlock", ListFilter,
    "Inspect execution steps, events, raw output and changes.",
    "Workspace sync", "Inspect the failure, retry the job and compare the before and after text.", [
      ["title / steps", "Name the run and supply TraceStep records as execution progresses."],
      ["response / events / raw", "Pass rendered output and the event and raw text. Redact private data in the host."],
      ["comparison / onRetry()", "Optionally pass before and after strings and a retry action."],
    ]],
];

export const blockDocs: ComponentDoc[] = specs.map(([id, name, symbol, icon, description, title, instruction, rows]) => ({
  slug: "blocks/" + id, name, symbol, icon, description,
  examples: [example("blocks/" + id, title, instruction)],
  api: { columns: ["Input or action", "Use"], rows },
}));
