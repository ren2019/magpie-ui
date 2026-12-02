import {
  AlignLeft, CalendarDays, CalendarClock, ChevronsUpDown, CircleDot, Columns2,
  FormInput, Hash, SlidersHorizontal, SquareCheck, TextCursorInput, ToggleLeft,
} from "lucide-react";
import { example, props } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

export const formDocs: ComponentDoc[] = [
  {
    slug: "textarea", name: "Textarea", icon: AlignLeft,
    description: "Enter or edit multi-line text.",
    examples: [example("forms/textarea", "Workspace notes", "Type a note to see the character count update.")],
    api: props([
      ["rows", "number", "3", "Set the number of visible lines."],
      ["value / defaultValue", "string", "unset", "Supply the current or initial text."],
      ["maxLength", "number", "unset", "Limit the length of the text."],
    ]),
  },
  {
    slug: "field", name: "Field", icon: FormInput,
    description: "Group a control with its label, hint, or validation error.",
    examples: [example("forms/field", "Validate a workspace slug", "Replace the space with a hyphen to clear the error.")],
    api: props([
      ["orientation", "vertical | horizontal", "vertical", "Arrange the contents as a stack or a row."],
      ["invalid", "boolean", "false", "Mark the group as invalid and style its inputs."],
      ["FieldLabel.htmlFor", "string", "unset", "Associate a label with the control's ID."],
      ["FieldDescription / FieldError", "ReactNode children", "unset", "Render the hint or error and reference its ID on the control."],
    ]),
  },
  {
    slug: "checkbox", name: "Checkbox", icon: SquareCheck,
    description: "Toggle an option or represent a mixed selection.",
    examples: [example("forms/checkbox", "Notification channels", "Toggle a single channel or toggle them all at once.")],
    api: props([
      ["checked / defaultChecked", "boolean | indeterminate", "false (uncontrolled)", "Set the current or initial check state."],
      ["onCheckedChange", "(state) => void", "unset", "Respond to a changed check state."],
      ["name", "string", "unset", "Identify the value when the checkbox is submitted with a form."],
    ]),
  },
  {
    slug: "slider", name: "Slider", icon: SlidersHorizontal,
    description: "Adjust a numeric value or range.",
    examples: [example("forms/slider", "Target utilization range", "Drag a thumb or focus it and use the arrow keys to move it in increments of five.")],
    api: props([
      ["value / defaultValue", "number[]", "[min] (uncontrolled)", "Supply one value for each thumb."],
      ["min / max", "number", "0 / 100", "Set the range bounds."],
      ["step", "number", "1", "Set the increment for value changes."],
      ["thumbLabels", "readonly string[]", "unset", "Give each thumb its own accessible name."],
      ["onValueChange", "(values: number[]) => void", "unset", "Respond to adjustments."],
    ]),
  },
  {
    slug: "radio-group", name: "Radio Group", symbol: "RadioGroup", icon: CircleDot,
    description: "Choose one option from a visible list.",
    examples: [example("forms/radio-group", "Email digest schedule", "Choose a schedule with the pointer or arrow keys.")],
    api: props([
      ["value / defaultValue", "string", "unset", "Supply the selected or initial item value."],
      ["onValueChange", "(value: string) => void", "unset", "Respond to a new selection."],
      ["RadioGroupItem.value", "string", "required", "Identify an option in the group."],
      ["orientation", "horizontal | vertical", "unset", "Set the group layout and keyboard navigation axis."],
    ]),
  },
  {
    slug: "toggle", name: "Toggle", icon: ToggleLeft,
    description: "Press a button to turn an independent action on or off.",
    examples: [example("forms/toggle", "Pin a workspace", "Press the button to pin or unpin the workspace.")],
    api: props([
      ["pressed / defaultPressed", "boolean", "false (uncontrolled)", "Set the current or initial pressed state."],
      ["onPressedChange", "(pressed: boolean) => void", "unset", "Respond to a changed pressed state."],
      ["variant", "default | outline", "default", "Choose a plain or outlined button."],
    ]),
  },
  {
    slug: "combobox", name: "Combobox", icon: ChevronsUpDown,
    description: "Search a list and commit one option.",
    behavior: "Arrow keys move through matching options. Enter selects a highlighted option. Escape closes the list.",
    examples: [example("forms/combobox", "Find a team", "Type a team name, then select it with the keyboard or pointer.")],
    api: props([
      ["options", "readonly ComboboxOption[]", "required", "Provide a unique value, label, and optional disabled state for each option."],
      ["value / defaultValue", "string | null", "null (uncontrolled)", "Supply the selected or initial option value."],
      ["onValueChange", "(value: string | null) => void", "unset", "Respond to selection or clearing."],
      ["emptyText", "string", "No matches.", "Describe the result when the filter returns no options."],
    ]),
  },
  {
    slug: "input-group", name: "Input Group", symbol: "InputGroup", icon: TextCursorInput,
    description: "Place supporting text next to an input.",
    examples: [example("forms/input-group", "Enter a delay with a unit", "Change the delay while the unit stays visible.")],
    api: props([
      ["InputGroupInput", "Input props", "unset", "Render the editable input inside the group."],
      ["InputGroupAddon", "span props", "unset", "Render an adjacent unit, prefix, or short label."],
    ]),
  },
  {
    slug: "toggle-group", name: "Toggle Group", symbol: "ToggleGroup", icon: Columns2,
    description: "Choose one or more pressed buttons in a group.",
    examples: [example("forms/toggle-group", "Switch record views", "Choose a view. Arrow keys move focus within the group.")],
    api: props([
      ["type", "single | multiple", "required", "Choose whether one or several items can be pressed."],
      ["value / defaultValue", "string | string[]", "empty (uncontrolled)", "Supply a string for single selection or an array for multiple selection."],
      ["onValueChange", "(value) => void", "unset", "Respond to a selection change."],
      ["ToggleGroupItem.value", "string", "required", "Identify an option in the group."],
    ]),
  },
  {
    slug: "date-picker", name: "Date Picker", symbol: "DatePicker", icon: CalendarClock,
    description: "Enter a date or choose one from a calendar.",
    behavior: "Type a date in YYYY-MM-DD format. The calendar opens on the selected date and returns focus to its trigger on Escape.",
    examples: [example("forms/date-picker", "Schedule a due date", "Edit the date directly or use the calendar button. Try a non-existent date to see validation.")],
    api: props([
      ["value / defaultValue", "CalendarDate | null", "null (uncontrolled)", "Supply the current or initial date in YYYY-MM-DD format."],
      ["onValueChange", "(date: CalendarDate | null) => void", "unset", "Respond to a valid date or a cleared field."],
      ["min / max", "CalendarDate", "unset", "Limit calendar and text entry to these inclusive bounds."],
      ["calendarLabel", "string", "Choose date", "Name the calendar button and calendar dialog."],
    ]),
  },
  {
    slug: "calendar", name: "Calendar", icon: CalendarDays,
    description: "Browse a monthly grid and select a date.",
    behavior: "Arrow keys move by day or week. Home and End move within the week. Page Up and Page Down change months.",
    examples: [example("forms/calendar", "Select a date in a month", "Select a day with the pointer or Enter. Use the header buttons to change months.")],
    api: props([
      ["value / defaultValue", "CalendarDate | null", "unset", "Supply a selected or initial date in YYYY-MM-DD format."],
      ["defaultMonth", "CalendarDate", "selected date or today", "Choose the month shown when the calendar first renders."],
      ["onValueChange", "(date: CalendarDate) => void", "unset", "Respond to selection."],
      ["weekStartsOn", "0 | 1 | 2 | 3 | 4 | 5 | 6", "0", "Choose the first weekday. Zero is Sunday."],
      ["isDateDisabled", "(date: CalendarDate) => boolean", "unset", "Mark individual dates as unavailable."],
    ]),
  },
  {
    slug: "input-otp", name: "Input OTP", symbol: "InputOTP", icon: Hash,
    description: "Enter a fixed-length numeric code in one accessible field.",
    examples: [example("forms/input-otp", "Enter a verification code", "Type or paste digits. The number of filled slots updates with the value.")],
    api: props([
      ["length", "number", "6", "Set the number of digits."],
      ["value / defaultValue", "string", "empty (uncontrolled)", "Supply the current or initial digit string."],
      ["onValueChange", "(value: string) => void", "unset", "Respond to a change in the digit string."],
    ]),
  },
  {
    slug: "native-select", name: "Native Select", symbol: "NativeSelect", icon: ChevronsUpDown,
    description: "Choose an option using the platform's built-in select control.",
    examples: [example("forms/native-select", "Set a time zone", "Open the system option picker and select a time zone.")],
    api: props([
      ["value / defaultValue", "string | string[]", "unset", "Set the current or initial selection."],
      ["onChange", "(event) => void", "unset", "Read the chosen value from the native change event."],
      ["children", "option or optgroup elements", "unset", "Declare the choices."],
    ]),
  },
];
