import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { Input } from "./basics.js";
import { classNames } from "./class-name.js";

export type ComboboxOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type ComboboxProps = Omit<ComponentProps<typeof Input>, "type" | "value" | "defaultValue" | "onChange"> & {
  options: readonly ComboboxOption[];
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string | null) => void;
  emptyText?: string;
};

export function Combobox({
  options, value, defaultValue, onValueChange, emptyText = "No matches.", id: inputId,
  className, name, form, required, disabled, readOnly, ref, onKeyDown, onBlur, onFocus, ...props
}: ComboboxProps) {
  const unique = useId();
  const listId = `${unique}-options`;
  const input = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLUListElement>(null);
  const [local, setLocal] = useState<string | null>(defaultValue ?? null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const selected = value === undefined ? local : value;
  const selection = options.find((option) => option.value === selected);
  const label = selection?.label ?? "";
  const filter = query?.trim().toLocaleLowerCase() ?? "";
  const visible = options.filter((option) => option.label.toLocaleLowerCase().includes(filter));
  const enabled = visible.filter((option) => !option.disabled);
  const active = enabled.find((option) => option.value === highlighted);
  const canOpen = !disabled && !readOnly;
  const open = canOpen && expanded;
  const activeId = open && active ? `${listId}-${visible.indexOf(active)}` : undefined;

  useEffect(() => {
    input.current?.setCustomValidity(required && !selection ? "Choose an option." : "");
  }, [required, selection]);

  useEffect(() => {
    if (activeId) popup.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  function close() {
    setExpanded(false);
    setHighlighted(null);
    setQuery(null);
  }

  function select(option: ComboboxOption | null) {
    const next = option?.value ?? null;
    if (value === undefined) setLocal(next);
    if (next !== selected) onValueChange?.(next);
    close();
  }

  function move(delta: number) {
    const current = enabled.findIndex((option) => option.value === highlighted);
    const next = current < 0 ? (delta > 0 ? 0 : enabled.length - 1) : current + delta;
    setHighlighted(enabled[Math.max(0, Math.min(next, enabled.length - 1))]?.value ?? null);
  }

  return (
    <div className={classNames("mp-combobox", className)}>
      <Input
        {...props}
        ref={(element) => {
          input.current = element;
          if (typeof ref === "function") return ref(element);
          if (ref) ref.current = element;
        }}
        id={inputId}
        form={form}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={activeId}
        autoComplete="off"
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        value={query ?? label}
        onFocus={(event) => {
          onFocus?.(event);
          if (canOpen && !event.defaultPrevented) {
            setExpanded(true);
            setHighlighted(selected);
            event.currentTarget.select();
          }
        }}
        onClick={() => { if (canOpen) setExpanded(true); }}
        onBlur={(event) => {
          onBlur?.(event);
          if (query === "" && selected !== null && !required) select(null);
          else close();
        }}
        onChange={(event) => {
          const text = event.currentTarget.value;
          setQuery(text);
          setExpanded(true);
          setHighlighted(null);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || !canOpen || event.nativeEvent.isComposing) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setExpanded(true);
            move(event.key === "ArrowDown" ? 1 : -1);
          } else if (event.key === "Enter" && open) {
            event.preventDefault();
            if (active) select(active);
            else if (query === "" && !required) select(null);
          } else if (event.key === "Escape" && open) {
            event.preventDefault();
            event.stopPropagation();
            close();
          }
        }}
      />
      {name && <input type="hidden" form={form} name={name} value={selection?.value ?? ""} disabled={disabled} />}
      {open && (
        <div className="mp-popover mp-combobox__popup">
          {visible.length === 0 && <div role="status" className="mp-combobox__empty">{emptyText}</div>}
          <ul id={listId} className="mp-combobox__list" ref={popup} role="listbox" aria-label="Options">
            {visible.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === selected}
                aria-disabled={option.disabled || undefined}
                data-active={option.value === active?.value || undefined}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => { if (!option.disabled) select(option); }}
              >
                <span>{option.label}</span>
                {option.value === selected && <span className="mp-check" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
