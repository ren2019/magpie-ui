import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, KeyboardEvent } from "react";
import { Popover as RadixPopover } from "radix-ui";
import { Button, Input } from "./basics.js";
import { classNames } from "./class-name.js";

export type CalendarDate = `${number}-${number}-${number}`;
type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

function calendarDay(year: number, month: number, day: number) {
  const result = new Date(0);
  result.setUTCFullYear(year, month, day);
  return result;
}

export function parseCalendarDate(text: unknown): CalendarDate | undefined {
  if (isCalendarDate(text)) return text;
}

function isCalendarDate(text: unknown): text is CalendarDate {
  if (typeof text !== "string" || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(text)) return false;
  const year = Number(text.slice(0, 4));
  const month = Number(text.slice(5, 7));
  const day = Number(text.slice(8, 10));
  const date = calendarDay(year, month - 1, day);
  return year >= 1 && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function toDay(text: CalendarDate) {
  return calendarDay(Number(text.slice(0, 4)), Number(text.slice(5, 7)) - 1, Number(text.slice(8, 10)));
}

function toCalendarDate(date: Date) {
  const year = String(date.getUTCFullYear()).padStart(4, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return parseCalendarDate(`${year}-${month}-${day}`);
}

function todayInLocalCalendar() {
  const now = new Date();
  return calendarDay(now.getFullYear(), now.getMonth(), now.getDate());
}

function addDays(date: Date, offset: number) {
  return calendarDay(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + offset);
}

function addMonths(date: Date, offset: number) {
  const first = calendarDay(date.getUTCFullYear(), date.getUTCMonth() + offset, 1);
  const last = calendarDay(first.getUTCFullYear(), first.getUTCMonth() + 1, 0).getUTCDate();
  return calendarDay(first.getUTCFullYear(), first.getUTCMonth(), Math.min(date.getUTCDate(), last));
}

export type CalendarProps = Omit<ComponentProps<"div">, "defaultValue" | "onSelect"> & {
  value?: CalendarDate | null;
  defaultValue?: CalendarDate;
  defaultMonth?: CalendarDate;
  onValueChange?: (date: CalendarDate) => void;
  min?: CalendarDate;
  max?: CalendarDate;
  isDateDisabled?: (date: CalendarDate) => boolean;
  locale?: string;
  weekStartsOn?: Weekday;
};

export function Calendar({
  className, value, defaultValue, defaultMonth, onValueChange, min, max,
  isDateDisabled, locale = "en-US", weekStartsOn = 0, ...props
}: CalendarProps) {
  const heading = useId();
  const grid = useRef<HTMLTableElement>(null);
  const keyboardFocus = useRef(false);
  const [local, setLocal] = useState(defaultValue);
  const selected = value === undefined ? local : value;
  const [day, setDay] = useState(() => {
    const entry = parseCalendarDate(defaultMonth ?? selected);
    if (entry) return toDay(entry);
    const today = toCalendarDate(todayInLocalCalendar());
    if (min && today && today < min) return toDay(min);
    if (max && today && today > max) return toDay(max);
    return todayInLocalCalendar();
  });
  const today = toCalendarDate(todayInLocalCalendar());
  const focused = toCalendarDate(day);
  const first = calendarDay(day.getUTCFullYear(), day.getUTCMonth(), 1);
  const offset = (first.getUTCDay() - weekStartsOn + 7) % 7;
  const daysInMonth = calendarDay(day.getUTCFullYear(), day.getUTCMonth() + 1, 0).getUTCDate();
  const weekCount = Math.ceil((offset + daysInMonth) / 7);
  const formatOptions = { calendar: "gregory", timeZone: "UTC" };
  const monthLabel = new Intl.DateTimeFormat(locale, { ...formatOptions, month: "long", year: "numeric" }).format(first);
  const dayLabel = new Intl.DateTimeFormat(locale, { ...formatOptions, dateStyle: "full" });
  const shortWeekday = new Intl.DateTimeFormat(locale, { ...formatOptions, weekday: "narrow" });
  const fullWeekday = new Intl.DateTimeFormat(locale, { ...formatOptions, weekday: "long" });
  const dayNumber = new Intl.NumberFormat(locale);
  const firstWeek = addDays(first, -offset);

  useEffect(() => {
    if (!keyboardFocus.current) return;
    keyboardFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }, [day]);

  function move(next: Date, focus: boolean) {
    if (!toCalendarDate(next)) return;
    keyboardFocus.current = focus;
    setDay(next);
  }

  function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>, date: Date) {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let next: Date;
    const dayOfWeek = (date.getUTCDay() - weekStartsOn + 7) % 7;
    switch (event.key) {
      case "ArrowLeft": next = addDays(date, rtl ? 1 : -1); break;
      case "ArrowRight": next = addDays(date, rtl ? -1 : 1); break;
      case "ArrowUp": next = addDays(date, -7); break;
      case "ArrowDown": next = addDays(date, 7); break;
      case "Home": next = addDays(date, -dayOfWeek); break;
      case "End": next = addDays(date, 6 - dayOfWeek); break;
      case "PageUp": next = addMonths(date, event.shiftKey ? -12 : -1); break;
      case "PageDown": next = addMonths(date, event.shiftKey ? 12 : 1); break;
      default: return;
    }
    event.preventDefault();
    move(next, true);
  }

  return (
    <div className={classNames("mp-calendar", className)} {...props}>
      <div className="mp-calendar__header">
        <Button variant="ghost" size="sm" aria-label="Previous month" disabled={day.getUTCFullYear() === 1 && day.getUTCMonth() === 0} onClick={() => move(addMonths(day, -1), false)}>
          <span className="mp-calendar__arrow" aria-hidden="true" data-direction="previous" />
        </Button>
        <strong id={heading} aria-live="polite">{monthLabel}</strong>
        <Button variant="ghost" size="sm" aria-label="Next month" disabled={day.getUTCFullYear() === 9999 && day.getUTCMonth() === 11} onClick={() => move(addMonths(day, 1), false)}>
          <span className="mp-calendar__arrow" aria-hidden="true" data-direction="next" />
        </Button>
      </div>
      <table className="mp-calendar__grid" role="grid" aria-labelledby={heading} ref={grid}>
        <thead>
          <tr>
            {Array.from({ length: 7 }, (_, column) => {
              const date = addDays(firstWeek, column);
              return <th key={column} scope="col" aria-label={fullWeekday.format(date)}>{shortWeekday.format(date)}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weekCount }, (_, row) => (
            <tr key={row}>
              {Array.from({ length: 7 }, (_, column) => {
                const cell = row * 7 + column;
                const date = addDays(firstWeek, cell);
                const key = toCalendarDate(date);
                if (date.getUTCMonth() !== first.getUTCMonth() || !key) return <td key={cell} />;
                const disabled = Boolean((min && key < min) || (max && key > max) || isDateDisabled?.(key));
                return (
                  <td key={cell} aria-selected={key === selected}>
                    <button
                      type="button"
                      className="mp-calendar__day"
                      aria-label={dayLabel.format(date)}
                      aria-current={key === today ? "date" : undefined}
                      aria-disabled={disabled || undefined}
                      tabIndex={key === focused ? 0 : -1}
                      onKeyDown={(event) => moveWithKeys(event, date)}
                      onClick={() => {
                        if (disabled) return;
                        setDay(date);
                        if (value === undefined) setLocal(key);
                        onValueChange?.(key);
                      }}
                    >
                      {dayNumber.format(date.getUTCDate())}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type DatePickerProps = Omit<ComponentProps<typeof Input>, "type" | "value" | "defaultValue" | "onChange" | "min" | "max"> & {
  value?: CalendarDate | null;
  defaultValue?: CalendarDate;
  onValueChange?: (date: CalendarDate | null) => void;
  min?: CalendarDate;
  max?: CalendarDate;
  isDateDisabled?: (date: CalendarDate) => boolean;
  locale?: string;
  weekStartsOn?: Weekday;
  calendarLabel?: string;
  container?: ComponentProps<typeof RadixPopover.Portal>["container"];
};

export function DatePicker({
  value, defaultValue, onValueChange, min, max, isDateDisabled, locale,
  weekStartsOn, calendarLabel = "Choose date", container, className,
  disabled, readOnly, placeholder = "YYYY-MM-DD", onBlur, onKeyDown, onInvalid,
  "aria-describedby": describedBy, "aria-invalid": ariaInvalid, ref, ...props
}: DatePickerProps) {
  const errorId = useId();
  const calendar = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [local, setLocal] = useState<CalendarDate | null>(defaultValue ?? null);
  const [draft, setDraft] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);
  const [open, setOpen] = useState(false);
  const selected = value === undefined ? local : value;
  const text = draft ?? selected ?? "";
  const parsed = parseCalendarDate(text.trim());
  const message = dateInputError(text, parsed);
  const error = showError ? message : "";

  useEffect(() => {
    input.current?.setCustomValidity(message);
  }, [message]);

  function dateInputError(raw: string, date?: CalendarDate) {
    if (!raw.trim()) return props.required ? "Choose or enter a date." : "";
    if (!date) return "Enter a valid date in YYYY-MM-DD format.";
    if ((min && date < min) || (max && date > max) || isDateDisabled?.(date)) return "This date is unavailable.";
    return "";
  }

  function commit(next: CalendarDate | null) {
    if (value === undefined) setLocal(next);
    setDraft(null);
    setShowError(false);
    if (next !== selected) onValueChange?.(next);
  }

  function finish() {
    if (message) {
      setShowError(true);
      return;
    }
    commit(parsed ?? null);
  }

  return (
    <RadixPopover.Root open={open} onOpenChange={setOpen}>
      <div className={classNames("mp-date-picker", className)}>
        <div className="mp-date-picker__control">
          <Input
            {...props}
            ref={(element) => {
              input.current = element;
              if (typeof ref === "function") return ref(element);
              if (ref) ref.current = element;
            }}
            type="text"
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            placeholder={placeholder}
            aria-invalid={error ? true : ariaInvalid}
            aria-describedby={[describedBy, error && errorId].filter(Boolean).join(" ") || undefined}
            onChange={(event) => {
              const next = event.currentTarget.value;
              event.currentTarget.setCustomValidity(dateInputError(next, parseCalendarDate(next.trim())));
              setDraft(next);
            }}
            onBlur={(event) => { onBlur?.(event); finish(); }}
            onInvalid={(event) => { onInvalid?.(event); setShowError(true); }}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (event.key === "Enter" && !event.defaultPrevented) finish();
            }}
          />
          <RadixPopover.Trigger asChild>
            <Button size="icon" variant="outline" disabled={disabled || readOnly} aria-label={calendarLabel}>
              <span className="mp-date-picker__icon" aria-hidden="true" />
            </Button>
          </RadixPopover.Trigger>
        </div>
        {error && <span className="mp-field__error" id={errorId} role="alert">{error}</span>}
      </div>
      <RadixPopover.Portal container={container}>
        <RadixPopover.Content
          className="mp-popover mp-date-picker__popover"
          sideOffset={6}
          align="end"
          aria-label={calendarLabel}
          onOpenAutoFocus={(event) => {
            const first = calendar.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]');
            if (!first) return;
            event.preventDefault();
            first.focus();
          }}
        >
          <Calendar ref={calendar} value={selected} min={min} max={max} isDateDisabled={isDateDisabled} locale={locale} weekStartsOn={weekStartsOn}
            onValueChange={(next) => { commit(next); setOpen(false); }}
          />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
