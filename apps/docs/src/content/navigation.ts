import {
  ArrowLeftRight, ChevronsUpDown, ChevronsUp, CircleAlert, CornerDownRight, Info,
  Keyboard, Layers, Menu, MenuSquare, PanelLeft, PanelRight, Proportions,
  ScanLine, Search, SquareMenu, Columns2,
} from "lucide-react";
import { example, props } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

export const navigationDocs: ComponentDoc[] = [
  {
    slug: "breadcrumb", name: "Breadcrumb", icon: CornerDownRight,
    description: "Show the path to the current page.",
    examples: [example("navigation/breadcrumb", "Project path", "Select a parent link to move up one or more levels.")],
    api: props([
      ["Breadcrumb.aria-label", "string", "Breadcrumb", "Name the navigation landmark."],
      ["BreadcrumbLink.href", "string", "unset", "Set the link to a parent page."],
      ["BreadcrumbPage.children", "ReactNode", "unset", "Provide the current page name."],
    ]),
  },
  {
    slug: "sidebar", name: "Sidebar", icon: PanelLeft,
    description: "Group related destinations in a compact navigation rail.",
    examples: [example("navigation/sidebar", "Workspace settings", "Select a destination to change the active page.")],
    api: props([
      ["Sidebar.aria-label", "string", "Sidebar", "Name the navigation landmark."],
      ["SidebarGroupLabel.children", "ReactNode", "unset", "Name a group of destinations."],
      ["SidebarLink.aria-current", "page", "unset", "Mark the currently displayed page."],
    ]),
  },
  {
    slug: "tabs", name: "Tabs", icon: Columns2,
    description: "Switch between panels in the same view.",
    examples: [example("navigation/tabs", "Account settings", "Switch between profile details and access information.")],
    behavior: "Use the arrow keys to move between tabs. Set manual activation when a tab should wait for Enter or Space.",
    api: props([
      ["defaultValue / value", "string", "unset", "Set the initial or controlled panel."],
      ["activationMode", "automatic | manual", "automatic", "Choose whether moving focus also selects the tab."],
      ["onValueChange", "(value: string) => void", "unset", "Respond to a newly selected panel."],
      ["TabsTrigger.value / TabsContent.value", "string", "required", "Pair each tab with its panel."],
    ]),
  },
  {
    slug: "collapsible", name: "Collapsible", icon: ChevronsUpDown,
    description: "Reveal extra content without changing the current view.",
    examples: [example("navigation/collapsible", "Advanced settings", "Edit a project prefix and reopen the panel to see the current value.")],
    api: props([
      ["open / defaultOpen", "boolean", "false", "Set the controlled or initial visibility."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond when visibility changes."],
      ["CollapsibleTrigger.asChild", "boolean", "false", "Use an existing button as the trigger."],
    ]),
  },
  {
    slug: "accordion", name: "Accordion", icon: ChevronsUp,
    description: "Organize related content in expandable sections.",
    examples: [example("navigation/accordion", "Workspace help", "Open one answer at a time.")],
    behavior: "Arrow keys move between section triggers. Enter or Space toggles the focused section.",
    api: props([
      ["type", "single | multiple", "required", "Allow one or several expanded items."],
      ["collapsible", "boolean", "false", "In single mode, allow closing the expanded item."],
      ["value / defaultValue", "string | string[]", "unset", "Control or initialize the expanded items."],
      ["AccordionItem.value", "string", "required", "Identify a section."],
    ]),
  },
  {
    slug: "command", name: "Command", icon: Search,
    description: "Filter and run actions from a keyboard-friendly list.",
    examples: [example("navigation/command", "Workspace commands", "Type “board” to find Open projects or choose an action from the list.")],
    behavior: "Arrow keys move through enabled results. Enter runs the highlighted action. Escape clears the search.",
    api: props([
      ["actions", "readonly CommandAction[]", "required", "Supply unique IDs, labels, optional search terms, and disabled states."],
      ["onSelect", "(action: CommandAction) => void", "required", "Run the selected action."],
      ["label", "string", "Find a command", "Name the search field and results."],
      ["emptyMessage", "string", "No matching commands", "Describe an empty result."],
    ]),
  },
  {
    slug: "navigation-menu", name: "Navigation Menu", symbol: "NavigationMenu", icon: Menu,
    description: "Place section links behind a navigation button.",
    examples: [example("navigation/navigation-menu", "Project library", "Open Library and choose a destination.")],
    api: props([
      ["value / defaultValue", "string", "unset", "Control or initialize the open section."],
      ["onValueChange", "(value: string) => void", "unset", "Respond when the open section changes."],
      ["NavigationMenuItem.value", "string", "unset", "Identify a section."],
      ["NavigationMenuLink.active", "boolean", "false", "Mark the current destination."],
    ]),
  },
  {
    slug: "context-menu", name: "Context Menu", symbol: "ContextMenu", icon: SquareMenu,
    description: "Offer actions for the item under the pointer or keyboard focus.",
    examples: [example("navigation/context-menu", "File actions", "Right-click the file name or focus it and press Shift+F10 to pin the file.")],
    api: props([
      ["ContextMenuTrigger.disabled", "boolean", "false", "Disable the trigger and its keyboard shortcut."],
      ["ContextMenuContent.container", "HTMLElement", "document.body", "Choose where to place the menu."],
      ["ContextMenuItem.onSelect", "(event: Event) => void", "unset", "Run an action after selection."],
      ["ContextMenuItem.disabled", "boolean", "false", "Show an unavailable action."],
    ]),
  },
  {
    slug: "menubar", name: "Menubar", icon: MenuSquare,
    description: "Keep related application menus in one keyboard-accessible row.",
    examples: [example("navigation/menubar", "Workspace commands", "Use File to save a note and View to change the layout.")],
    behavior: "Use the horizontal arrow keys between menus and the vertical arrows within an open menu.",
    api: props([
      ["value / defaultValue", "string", "unset", "Control or initialize the open menu."],
      ["onValueChange", "(value: string) => void", "unset", "Respond when the open menu changes."],
      ["MenubarMenu.value", "string", "unset", "Identify a menu."],
      ["MenubarItem.onSelect", "(event: Event) => void", "unset", "Run a menu action."],
    ]),
  },
  {
    slug: "tooltip", name: "Tooltip", icon: Info,
    description: "Explain a control when it receives focus or the pointer hovers over it.",
    examples: [example("navigation/tooltip", "Sync settings", "Focus the sync button to see what the action uploads.")],
    api: props([
      ["TooltipProvider.delayDuration", "number", "700", "Set the hover delay in milliseconds."],
      ["TooltipTrigger.asChild", "boolean", "false", "Use an existing focusable control as the trigger."],
      ["TooltipContent.sideOffset", "number", "6", "Set the gap between the tooltip and its trigger."],
    ]),
  },
  {
    slug: "sheet", name: "Sheet", icon: PanelRight,
    description: "Open a modal panel from an edge of the page.",
    examples: [example("navigation/sheet", "View settings", "Open the panel and change the row density.")],
    behavior: "Escape and Done close the panel and return focus to its trigger.",
    api: props([
      ["open / defaultOpen", "boolean", "false", "Control or initialize panel visibility."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond when the panel opens or closes."],
      ["SheetContent.side", "start | end", "end", "Choose the opening edge in the current text direction."],
      ["SheetContent.closeLabel", "string", "Close dialog", "Name the icon-only close button."],
    ]),
  },
  {
    slug: "resizable", name: "Resizable", icon: Proportions,
    description: "Adjust how a pair of panels shares the available space.",
    examples: [example("navigation/resizable", "Note list and editor", "Drag the handle or use the arrow keys to resize the note list.")],
    behavior: "Hold Shift for larger changes. Home and End move to the configured size limits.",
    api: props([
      ["first / second", "ReactNode", "required", "Provide the two panel contents."],
      ["orientation", "horizontal | vertical", "horizontal", "Arrange the panels side by side or stacked."],
      ["value / defaultValue", "number", "50", "Control or initialize the first panel size as a percentage."],
      ["min / max", "number", "15 / 85", "Limit the first panel size as a percentage."],
      ["onValueChange", "(value: number) => void", "unset", "Respond to resizing."],
      ["handleLabel", "string", "Resize panels", "Name the keyboard-focusable resize handle."],
    ]),
  },
  {
    slug: "direction", name: "Direction", icon: ArrowLeftRight,
    description: "Set the writing direction and arrow-key behavior of a group.",
    examples: [example("navigation/direction", "Mirrored tabs", "Toggle direction, then use the arrow keys in the tab list.")],
    api: props([
      ["dir", "ltr | rtl", "required", "Set the DOM direction and the keyboard navigation direction."],
      ["children", "ReactNode", "unset", "Provide content that follows this direction."],
    ]),
  },
  {
    slug: "scroll-area", name: "Scroll Area", symbol: "ScrollArea", icon: ScanLine,
    description: "Keep overflowing content available within a fixed area.",
    examples: [example("navigation/scroll-area", "Workspace activity", "Scroll the list or focus it and use the arrow keys.")],
    api: props([
      ["orientation", "horizontal | vertical | both", "vertical", "Choose which axes can scroll."],
      ["viewportLabel", "string", "Scrollable content", "Name the focusable viewport."],
      ["type", "hover | scroll | auto | always", "hover", "Choose when custom scrollbars appear."],
    ]),
  },
  {
    slug: "kbd", name: "Kbd", icon: Keyboard,
    description: "Mark up an individual keyboard key or shortcut.",
    examples: [example("navigation/kbd", "Context menu shortcut", "Use one key label for each part of a chord.")],
    api: props([["children", "ReactNode", "unset", "Give the key a readable label."]]),
  },
  {
    slug: "alert-dialog", name: "Alert Dialog", symbol: "AlertDialog", icon: CircleAlert,
    description: "Ask for a decision before applying a consequential action.",
    examples: [example("navigation/alert-dialog", "Confirm archive", "Cancel to leave the project active or choose Archive to update its status.")],
    behavior: "The dialog initially focuses Cancel. Clicking outside leaves the decision open.",
    api: props([
      ["open / defaultOpen", "boolean", "false", "Control or initialize confirmation visibility."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond when the confirmation opens or closes."],
      ["AlertDialogAction.asChild / AlertDialogCancel.asChild", "boolean", "false", "Use existing buttons for the two responses."],
      ["AlertDialogContent.container", "HTMLElement", "document.body", "Choose where to place the confirmation."],
    ]),
  },
  {
    slug: "popover", name: "Popover", icon: Layers,
    description: "Place brief information or a compact form beside its trigger.",
    examples: [example("navigation/popover", "Page options", "Change the page size, then apply or cancel the edit.")],
    api: props([
      ["open / defaultOpen", "boolean", "false", "Control or initialize popover visibility."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond when the popover opens or closes."],
      ["PopoverContent.align", "start | center | end", "center", "Align the panel with its anchor."],
      ["PopoverContent.sideOffset", "number", "6", "Set the gap between the panel and its anchor."],
    ]),
  },
];
