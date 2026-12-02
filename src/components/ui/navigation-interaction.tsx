import { useId, useRef, useState } from "react";
import type { ComponentProps, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { Input } from "./basics.js";
import { classNames } from "./class-name.js";

export type CommandAction = {
  id: string;
  label: string;
  searchTerms?: readonly string[];
  disabled?: boolean;
};

type CommandProps = Omit<ComponentProps<"div">, "children" | "onSelect"> & {
  actions: readonly CommandAction[];
  onSelect: (action: CommandAction) => void;
  label?: string;
  placeholder?: string;
  emptyMessage?: string;
};

export function Command({
  actions,
  onSelect,
  label = "Find a command",
  placeholder = "Search commands",
  emptyMessage = "No matching commands",
  className,
  ...props
}: CommandProps) {
  const [query, setQuery] = useState("");
  const [requestedId, setRequestedId] = useState<string>();
  const listId = useId();
  const inputEl = useRef<HTMLInputElement>(null);
  const needle = query.trim().toLocaleLowerCase();
  const matches = actions.filter(({ label, searchTerms = [] }) =>
    [label, ...searchTerms].some((value) => value.toLocaleLowerCase().includes(needle)),
  );
  const enabled = matches.filter(({ disabled }) => !disabled);
  const active = enabled.find(({ id }) => id === requestedId) ?? enabled[0];
  const optionId = (id: string) => `${listId}-${encodeURIComponent(id)}`;

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && active) {
      event.preventDefault();
      onSelect(active);
    }
    if (event.key === "Escape" && query) {
      event.stopPropagation();
      setQuery("");
      setRequestedId(undefined);
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!enabled.length) return;
    const delta = event.key === "ArrowDown" ? 1 : -1;
    const current = enabled.findIndex(({ id }) => id === active?.id);
    const next = enabled[(current + delta + enabled.length) % enabled.length];
    setRequestedId(next.id);
    event.currentTarget.ownerDocument.getElementById(optionId(next.id))?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className={classNames("mp-command", className)} {...props}>
      <Input
        ref={inputEl}
        aria-label={label}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-expanded={true}
        aria-activedescendant={active && optionId(active.id)}
        autoComplete="off"
        placeholder={placeholder}
        role="combobox"
        value={query}
        onChange={(event) => { setQuery(event.currentTarget.value); setRequestedId(undefined); }}
        onKeyDown={onInputKeyDown}
      />
      <div className="mp-command-list" role="listbox" id={listId} aria-label={label}>
        {matches.map((action) => (
          <div
            className="mp-command-option"
            id={optionId(action.id)}
            key={action.id}
            role="option"
            aria-selected={active?.id === action.id}
            aria-disabled={action.disabled || undefined}
            onMouseDown={(event) => event.preventDefault()}
            onPointerMove={() => { if (!action.disabled) setRequestedId(action.id); }}
            onClick={() => { if (!action.disabled) { inputEl.current?.focus(); onSelect(action); } }}
          >
            {action.label}
          </div>
        ))}
      </div>
      {!matches.length && <div className="mp-command-empty" role="status">{emptyMessage}</div>}
    </div>
  );
}

type ResizableProps = Omit<ComponentProps<"div">, "children" | "onChange"> & {
  first: ReactNode;
  second: ReactNode;
  orientation?: "horizontal" | "vertical";
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  handleLabel?: string;
  onValueChange?: (value: number) => void;
};

export function Resizable({
  first,
  second,
  orientation = "horizontal",
  min = 15,
  max = 85,
  value,
  defaultValue = 50,
  handleLabel = "Resize panels",
  onValueChange,
  className,
  ...props
}: ResizableProps) {
  const [size, setSize] = useState(defaultValue);
  const firstId = useId();
  const activePointer = useRef<number | null>(null);
  const vertical = orientation === "vertical";
  const lower = Math.max(0, Math.min(100, min));
  const upper = Math.max(lower, Math.min(100, max));
  const fit = (next: number) => Math.max(lower, Math.min(upper, next));
  const current = fit(value ?? size);

  function setNext(next: number) {
    const updated = fit(next);
    if (updated === current) return;
    if (value === undefined) setSize(updated);
    onValueChange?.(updated);
  }

  function onHandleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const sign = vertical || getComputedStyle(event.currentTarget).direction === "ltr" ? 1 : -1;
    const step = event.shiftKey ? 10 : 2;
    const increase = vertical ? "ArrowDown" : "ArrowRight";
    const decrease = vertical ? "ArrowUp" : "ArrowLeft";
    if (event.key === increase) setNext(current + sign * step);
    else if (event.key === decrease) setNext(current - sign * step);
    else if (event.key === "Home") setNext(lower);
    else if (event.key === "End") setNext(upper);
    else return;
    event.preventDefault();
  }

  function moveHandle(event: PointerEvent<HTMLDivElement>) {
    if (activePointer.current !== event.pointerId) return;
    const group = event.currentTarget.parentElement;
    if (!group) return;
    const bounds = group.getBoundingClientRect();
    if (vertical) {
      if (bounds.height) setNext(Math.round((event.clientY - bounds.top) / bounds.height * 100));
      return;
    }
    const rtl = getComputedStyle(group).direction === "rtl";
    if (bounds.width) {
      const offset = rtl ? bounds.right - event.clientX : event.clientX - bounds.left;
      setNext(Math.round(offset / bounds.width * 100));
    }
  }

  return (
    <div className={classNames("mp-resizable", className)} {...props} data-orientation={orientation}>
      <div id={firstId} className="mp-resizable-pane" style={{ flexBasis: `${current}%` }}>{first}</div>
      <div
        className="mp-resizable-handle"
        role="separator"
        tabIndex={0}
        aria-label={handleLabel}
        aria-orientation={vertical ? "horizontal" : "vertical"}
        aria-controls={firstId}
        aria-valuemin={lower}
        aria-valuemax={upper}
        aria-valuenow={current}
        aria-valuetext={`${current}%`}
        onKeyDown={onHandleKeyDown}
        onPointerDown={(event) => {
          if (event.button !== 0 || activePointer.current !== null) return;
          activePointer.current = event.pointerId;
          event.currentTarget.focus();
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={moveHandle}
        onLostPointerCapture={(event) => {
          if (activePointer.current === event.pointerId) activePointer.current = null;
        }}
      />
      <div className="mp-resizable-pane">{second}</div>
    </div>
  );
}
