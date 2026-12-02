import {
  Activity, AlertCircle, BarChart3, ChevronRight, Circle, CircleDashed, Columns3,
  Inbox, LayoutList, Rows3, Table2, Timer,
} from "lucide-react";
import { example, props } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

export const dataDocs: ComponentDoc[] = [
  {
    slug: "table", name: "Table", icon: Table2,
    description: "Present records in labeled rows and columns.",
    examples: [example("data/table", "Job history", "Use column headings, row headings, and a caption to explain the table.")],
    api: { columns: ["Part", "Element", "Use"], rows: [
      ["Table", "table", "Wrap the table in a scrollable frame."],
      ["TableHeader / TableBody / TableFooter", "thead / tbody / tfoot", "Structure the table by section."],
      ["TableRow / TableHead / TableCell", "tr / th / td", "Render a row, header, or body cell."],
      ["TableCaption", "caption", "Describe the data presented in the table."],
    ] },
  },
  {
    slug: "data-table", name: "Data Table", symbol: "DataTable", icon: Rows3,
    description: "Sort, filter, page through, and select rows from a set of records.",
    examples: [example("data/data-table", "Workspace projects", "Select a project, then filter the list. Selection stays with the original record.")],
    behavior: "Select page applies to the visible page. Filtering and pagination retain selected records.",
    api: props([
      ["rows", "readonly Row[]", "required", "Supply the records displayed by the table."],
      ["columns", "readonly DataTableColumn<Row>[]", "required", "Describe each column with id, header, and a cell renderer. Add compare to enable sorting."],
      ["getRowId", "(row: Row) => string", "required", "Return a stable key for each record."],
      ["pageSize", "number", "5", "Set how many filtered rows appear on each page."],
      ["filter", "{ label, matches }", "unset", "Provide the search input label and a predicate receiving the row and trimmed query."],
      ["selection", "{ ids, getLabel, onChange }", "unset", "Own selected row IDs and handle selection changes in the caller."],
      ["label", "string", "required", "Give the table an accessible name."],
    ]),
  },
  {
    slug: "pagination", name: "Pagination", icon: ChevronRight,
    description: "Navigate a collection split across numbered pages.",
    examples: [example("data/pagination", "Activity pages", "Move using the numbered pages or the Previous and Next controls.")],
    api: props([
      ["page", "number", "required", "Identify the active page with a one-based number."],
      ["pageCount", "number", "required", "Supply the total number of pages."],
      ["onPageChange", "(page: number) => void", "required", "Update the active page when requested."],
      ["label", "string", "Pagination", "Name this navigation landmark."],
    ]),
  },
  {
    slug: "skeleton", name: "Skeleton", icon: LayoutList,
    description: "Reserve space for content that is still loading.",
    examples: [example("data/skeleton", "Loading and loaded", "Compare the loading placeholders with the layout they replace.")],
    api: props([
      ["style / className", "CSSProperties / string", "unset", "Size the placeholder to match the content."],
      ["aria-busy on the container", "boolean", "unset", "Announce the loading region while the placeholder stays hidden from assistive technology."],
    ]),
  },
  {
    slug: "spinner", name: "Spinner", icon: CircleDashed,
    description: "Show that work is in progress when its duration is unknown.",
    examples: [example("data/spinner", "Sync status", "Swap the spinner for a completion message when a sync finishes.")],
    api: props([
      ["label", "string", "Loading", "Describe the pending operation to assistive technology."],
      ["style / className", "CSSProperties / string", "unset", "Adjust the font size to scale the spinner."],
    ]),
  },
  {
    slug: "empty", name: "Empty", icon: Inbox,
    description: "Explain why a collection has no records and offer a next action.",
    examples: [example("data/empty", "No pinned projects", "Give the user a way to add the first item directly from the empty state.")],
    api: { columns: ["Part", "Element", "Use"], rows: [
      ["Empty", "div", "Group the message and any recovery action."],
      ["EmptyTitle", "h3", "Name the empty state."],
      ["EmptyDescription", "p", "Explain what can appear here."],
    ] },
  },
  {
    slug: "alert", name: "Alert", icon: AlertCircle,
    description: "Show information or an error inline with the page.",
    examples: [example("data/alert", "Informative and destructive states", "Compare a scheduled sync with a failure message.")],
    api: props([
      ["variant", "default | destructive", "default", "Set the visual treatment."],
      ["role", "ARIA role", "alert", "Use status for routine updates and alert for urgent changes."],
      ["children", "ReactNode", "unset", "Compose the message using AlertTitle and AlertDescription."],
    ]),
  },
  {
    slug: "toast", name: "Toast", icon: Activity,
    description: "Show brief feedback after a user action.",
    examples: [example("data/toast", "Save notification", "Show a notification after saving. It can be dismissed before the delay ends.")],
    api: props([
      ["ToastProvider.duration", "number", "5000", "Set the default delay in milliseconds."],
      ["Toast.open / defaultOpen", "boolean", "unset", "Control whether the toast is open or set its initial state."],
      ["Toast.onOpenChange", "(open: boolean) => void", "unset", "Respond when a toast opens or closes."],
      ["ToastViewport", "component", "required", "Provide the destination for notifications."],
    ]),
  },
  {
    slug: "button-group", name: "Button Group", symbol: "ButtonGroup", icon: Columns3,
    description: "Join related buttons while preserving their individual behavior.",
    examples: [example("data/button-group", "Previous and next", "Group adjacent navigation controls under one accessible label.")],
    api: props([
      ["orientation", "horizontal | vertical", "horizontal", "Choose the direction of the joined buttons."],
      ["aria-label", "string", "unset", "Name the group when its purpose is not apparent."],
      ["children", "ReactNode", "unset", "Pass adjacent Button components."],
    ]),
  },
  {
    slug: "progress", name: "Progress", icon: Timer,
    description: "Report how much of an operation has completed.",
    examples: [example("data/progress", "Import records", "Advance from the current count to the maximum to see a determinate progress bar.")],
    api: props([
      ["value", "number | null", "null", "Supply the completion count or use null for indeterminate progress."],
      ["max", "number", "100", "Set the total work in the same units as value."],
      ["aria-label", "string", "unset", "Name the operation being tracked."],
    ]),
  },
  {
    slug: "chart", name: "Chart", icon: BarChart3,
    description: "Compare labeled numeric series in a compact horizontal bar chart.",
    examples: [example("data/chart", "Job outcomes", "Compare the palettes. Patterned bars, series names, and values distinguish outcomes without relying on color.")],
    api: props([
      ["label", "string", "required", "Describe the data shown in the figure."],
      ["series", "readonly ChartSeries<Key>[]", "required", "Give each series a key and visible label."],
      ["data", "readonly ChartPoint<Key>[]", "required", "Provide uniquely labeled categories and nonnegative numeric values for each series."],
      ["palette", "default | color-vision-friendly", "default", "Choose the colors. The color-vision-friendly palette adds patterns."],
      ["formatValue", "(value: number) => string", "String", "Format the numbers shown beside the bars."],
    ]),
  },
  {
    slug: "item", name: "Item", icon: Circle,
    description: "Present a compact row with a title, supporting text, and actions.",
    examples: [example("data/item", "Report row", "Keep the item’s description beside its action and preserve the selected state.")],
    api: { columns: ["Part", "Element", "Use"], rows: [
      ["Item", "div", "Arrange one record in a compact row."],
      ["ItemContent", "div", "Group ItemTitle and ItemDescription."],
      ["ItemActions", "div", "Align the actions beside the record."],
    ] },
  },
];
