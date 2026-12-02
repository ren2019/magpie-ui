import {
  BadgeCheck, BetweenHorizontalStart, CaseSensitive, ChevronDown, Ellipsis,
  Keyboard, MousePointer2, PanelTop, Square, Tag, ToggleRight,
} from "lucide-react";
import { example, props } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

export const foundationDocs: ComponentDoc[] = [
  {
    slug: "button", name: "Button", icon: MousePointer2,
    description: "Trigger an action with a labeled control.",
    examples: [
      example("button-variants", "Variants", "Use the default style for the primary action and Destructive for actions like deletion."),
      example("button-sizes", "Sizes", "Use Small in a compact row and Icon for a single symbol with an accessible name."),
      example("button-disabled", "Disabled", "Disable an action when the user cannot run it."),
      example("button", "Form actions", "Set type to submit on the action that sends the form."),
    ],
    api: props([
      ["variant", "default | secondary | outline | ghost | destructive", "default", "Choose the button’s emphasis."],
      ["size", "default | sm | icon", "default", "Change the button dimensions."],
      ["disabled", "boolean", "false", "Prevent interaction with a native button."],
      ["type", "button | submit | reset", "button", "Set the native button’s form behavior."],
      ["asChild", "boolean", "false", "Apply the button styles to a single child such as a link."],
    ]),
  },
  {
    slug: "label", name: "Label", icon: Tag,
    description: "Give a form control a visible, accessible name.",
    examples: [
      example("label", "Associated control", "Click the label to focus the input linked by its ID."),
      example("label-hint", "Required field with a hint", "Keep the field name in the label and associate the instructions with aria-describedby."),
    ],
    api: props([
      ["htmlFor", "string", "unset", "Match the ID of the form control."],
      ["children", "ReactNode", "unset", "Supply the visible field name."],
    ]),
  },
  {
    slug: "separator", name: "Separator", icon: BetweenHorizontalStart,
    description: "Divide related content or controls.",
    examples: [
      example("separator", "Horizontal", "Separate stacked content or settings rows."),
      example("separator-vertical", "Vertical", "Divide inline items in a row."),
    ],
    api: props([
      ["orientation", "horizontal | vertical", "horizontal", "Choose the direction of the divider."],
      ["decorative", "boolean", "true", "Keep the separator out of the accessibility tree by default."],
    ]),
  },
  {
    slug: "typography", name: "Typography", icon: CaseSensitive,
    description: "Give headings, paragraphs, and inline text a consistent style.",
    examples: [
      example("typography", "Headings and body", "Use heading levels to reflect the document structure."),
      example("typography-inline", "Supporting text", "Use muted text for context, small text for notes, and code for identifiers."),
    ],
    api: props([
      ["variant", "h1 | h2 | h3 | p | muted | small | code", "p", "Choose the text style and rendered HTML element."],
      ["children", "ReactNode", "unset", "Supply the content for that element."],
    ]),
  },
  {
    slug: "input", name: "Input", icon: Keyboard,
    description: "Collect text and other native input values.",
    examples: [
      example("input", "Controlled value", "Type a name to see the character count update."),
      example("input-states", "Invalid and read-only", "Correct the email address. The account ID can be selected and copied."),
    ],
    api: props([
      ["type", "HTML input type", "text", "Choose the input semantics, such as email or search."],
      ["value / defaultValue", "native input value", "unset", "Control the value or supply its initial value."],
      ["readOnly / disabled", "boolean", "false", "Allow reading without editing, or disable interaction."],
      ["aria-invalid", "ARIA invalid state", "unset", "Mark invalid input and associate an explanation with aria-describedby."],
    ]),
  },
  {
    slug: "switch", name: "Switch", icon: ToggleRight,
    description: "Turn a setting on or off.",
    examples: [
      example("switch", "Controlled setting", "Toggle notifications to see the saved state update in the example."),
      example("switch-disabled", "Managed setting", "Show the current value and explain why it cannot be changed."),
    ],
    api: props([
      ["checked", "boolean", "unset", "Control the current state."],
      ["defaultChecked", "boolean", "false", "Set the initial uncontrolled value."],
      ["onCheckedChange", "(checked: boolean) => void", "unset", "Respond when the state changes."],
      ["disabled", "boolean", "false", "Prevent changes to the switch."],
    ]),
  },
  {
    slug: "select", name: "Select", icon: ChevronDown,
    description: "Choose one value from a list of options.",
    examples: [
      example("select", "Default selection", "Start with an existing value and allow the user to choose another."),
      example("select-placeholder", "Placeholder and unavailable option", "Prompt for a choice and show an option the user cannot select."),
    ],
    api: props([
      ["value / defaultValue", "string", "unset", "Control the selection or provide its initial value."],
      ["onValueChange", "(value: string) => void", "unset", "Respond to a new selection."],
      ["SelectValue.placeholder", "ReactNode", "unset", "Show a hint until the user chooses an option."],
      ["SelectItem.disabled", "boolean", "false", "Show an option without allowing selection."],
      ["SelectContent.position", "popper | item-aligned", "popper", "Position the list relative to the trigger."],
    ]),
  },
  {
    slug: "dropdown-menu", name: "Dropdown Menu", symbol: "DropdownMenu", icon: Ellipsis,
    description: "Group actions behind a single trigger.",
    examples: [
      example("dropdown-menu", "Project actions", "Group actions for the same item under one compact trigger."),
      example("dropdown-menu-disabled", "Disabled action", "Keep an unavailable action visible beside the available actions."),
    ],
    api: props([
      ["open / defaultOpen", "boolean", "false (uncontrolled)", "Control the menu or give it an initial open state."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond to opening and closing."],
      ["DropdownMenuContent.sideOffset", "number", "6", "Set the gap between the trigger and menu."],
      ["DropdownMenuItem.onSelect", "(event: Event) => void", "unset", "Run an action when the item is selected."],
      ["DropdownMenuItem.disabled", "boolean", "false", "Prevent selection of an item."],
    ]),
  },
  {
    slug: "dialog", name: "Dialog", icon: PanelTop,
    description: "Open a modal for a focused action or confirmation.",
    behavior: "Press Esc to close. Focus returns to the trigger when the dialog closes.",
    examples: [
      example("dialog", "Edit a setting", "Open a form, then save the new workspace name or cancel the edit."),
      example("dialog-details", "Read-only details", "Show supporting information and give the user a labeled way to close it."),
    ],
    api: props([
      ["open / defaultOpen", "boolean", "false (uncontrolled)", "Control the dialog or set its initial state."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond to opening and closing."],
      ["DialogTrigger.asChild", "boolean", "false", "Use an existing button as the trigger."],
      ["DialogContent.closeLabel", "string", "Close dialog", "Set the accessible name of the built-in close button."],
      ["DialogContent.container", "HTMLElement", "document.body", "Place the overlay inside a themed subtree."],
    ]),
  },
  {
    slug: "card", name: "Card", icon: Square,
    description: "Group a related set of information and actions.",
    examples: [
      example("card-summary", "Summary", "Group a single metric with its label and supporting context."),
      example("card", "With actions", "Put the action in the footer and update the membership badge when it changes."),
    ],
    api: {
      columns: ["Part", "Element", "Use"],
      rows: [
        ["Card", "div", "Contain the full group."],
        ["CardHeader", "div", "Group the title and description."],
        ["CardTitle / CardDescription", "h3 / p", "Give the card a title and optional context."],
        ["CardContent", "div", "Render the main content."],
        ["CardFooter", "div", "Place actions or supporting content after the main content."],
      ],
    },
  },
  {
    slug: "badge", name: "Badge", icon: BadgeCheck,
    description: "Show a concise status or category.",
    examples: [
      example("badge", "Variants", "Compare default, secondary, and outline treatments."),
      example("badge-in-a-list", "Status in a list", "Add status text beside each item so it can be read without relying on color."),
    ],
    api: props([
      ["variant", "default | secondary | outline", "default", "Choose how strongly the badge stands out."],
      ["children", "ReactNode", "unset", "Supply the label for the status or category."],
    ]),
  },
];
