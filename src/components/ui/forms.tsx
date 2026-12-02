import { useState } from "react";
import type { ClipboardEvent, ComponentProps } from "react";
import {
  Checkbox as RadixCheckbox,
  RadioGroup as RadixRadioGroup,
  Slider as RadixSlider,
  Toggle as RadixToggle,
  ToggleGroup as RadixToggleGroup,
} from "radix-ui";
import { Input, Label } from "./basics.js";
import { classNames } from "./class-name.js";

export { Calendar, DatePicker, parseCalendarDate } from "./forms-calendar.js";
export type { CalendarDate, CalendarProps, DatePickerProps } from "./forms-calendar.js";
export { Combobox } from "./forms-combobox.js";
export type { ComboboxOption, ComboboxProps } from "./forms-combobox.js";

export function Textarea({ className, rows = 3, ...props }: ComponentProps<"textarea">) {
  return <textarea className={classNames("mp-textarea", className)} rows={rows} {...props} />;
}

type FieldProps = ComponentProps<"div"> & {
  orientation?: "vertical" | "horizontal";
  invalid?: boolean;
};

export function Field({ className, orientation = "vertical", invalid, ...props }: FieldProps) {
  return (
    <div className={classNames("mp-field", className)} data-orientation={orientation} data-invalid={invalid || undefined} {...props} />
  );
}

export const FieldLabel = Label;

export function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={classNames("mp-field__description", className)} {...props} />;
}

export function FieldError({ className, ...props }: ComponentProps<"p">) {
  return <p className={classNames("mp-field__error", className)} role="alert" {...props} />;
}

export function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
  return <fieldset className={classNames("mp-fieldset", className)} {...props} />;
}

export function FieldLegend({ className, ...props }: ComponentProps<"legend">) {
  return <legend className={classNames("mp-fieldset__legend", className)} {...props} />;
}

export function Checkbox({ className, ...props }: ComponentProps<typeof RadixCheckbox.Root>) {
  return (
    <RadixCheckbox.Root className={classNames("mp-checkbox", className)} {...props}>
      <RadixCheckbox.Indicator aria-hidden="true" className="mp-checkbox__indicator" />
    </RadixCheckbox.Root>
  );
}

export function Slider({
  className,
  value,
  defaultValue,
  min = 0,
  thumbLabels,
  ...props
}: ComponentProps<typeof RadixSlider.Root> & { thumbLabels?: readonly string[] }) {
  const thumbs = value ?? defaultValue ?? [min];
  return (
    <RadixSlider.Root
      className={classNames("mp-slider", className)}
      min={min}
      value={value}
      defaultValue={defaultValue}
      {...props}
    >
      <RadixSlider.Track className="mp-slider__track">
        <RadixSlider.Range className="mp-slider__range" />
      </RadixSlider.Track>
      {thumbs.map((_, index) => (
        <RadixSlider.Thumb
          key={index}
          className="mp-slider__thumb"
          aria-label={thumbLabels?.[index] ?? props["aria-label"] ?? (thumbs.length === 1 ? "Value" : `Value ${index + 1}`)}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={props["aria-describedby"]}
        />
      ))}
    </RadixSlider.Root>
  );
}

export function RadioGroup({ className, ...props }: ComponentProps<typeof RadixRadioGroup.Root>) {
  return <RadixRadioGroup.Root className={classNames("mp-radio-group", className)} {...props} />;
}

export function RadioGroupItem({ className, ...props }: ComponentProps<typeof RadixRadioGroup.Item>) {
  return (
    <RadixRadioGroup.Item className={classNames("mp-radio", className)} {...props}>
      <RadixRadioGroup.Indicator aria-hidden="true" className="mp-radio__indicator" />
    </RadixRadioGroup.Item>
  );
}

type ToggleVariant = "default" | "outline";

export function Toggle({
  className, variant = "default", ...props
}: ComponentProps<typeof RadixToggle.Root> & { variant?: ToggleVariant }) {
  return <RadixToggle.Root className={classNames("mp-toggle", `mp-toggle--${variant}`, className)} {...props} />;
}

export function ToggleGroup({
  className, ...props
}: ComponentProps<typeof RadixToggleGroup.Root>) {
  return <RadixToggleGroup.Root className={classNames("mp-toggle-group", className)} {...props} />;
}

export function ToggleGroupItem({
  className, ...props
}: ComponentProps<typeof RadixToggleGroup.Item>) {
  return <RadixToggleGroup.Item className={classNames("mp-toggle", className)} {...props} />;
}

export function InputGroup({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-input-group", className)} {...props} />;
}

export function InputGroupAddon({ className, ...props }: ComponentProps<"span">) {
  return <span className={classNames("mp-input-group__addon", className)} {...props} />;
}

export function InputGroupInput({ className, ...props }: ComponentProps<typeof Input>) {
  return <Input className={classNames("mp-input-group__input", className)} {...props} />;
}

export function NativeSelect({ className, ...props }: ComponentProps<"select">) {
  return <select className={classNames("mp-native-select", className)} {...props} />;
}

export type InputOTPProps = Omit<ComponentProps<"input">, "value" | "defaultValue" | "type" | "maxLength"> & {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function InputOTP({
  className, length = 6, value, defaultValue = "", onValueChange, onChange, onPaste,
  onSelect, inputMode = "numeric", autoComplete = "one-time-code", style, ...props
}: InputOTPProps) {
  const slots = Number.isInteger(length) && length > 0 ? length : 6;
  const normalize = (text: string) => text.replace(/[^0-9]/g, "").slice(0, slots);
  const [local, setLocal] = useState(() => normalize(defaultValue));
  const [cursor, setCursor] = useState<number | null>(null);
  const code = normalize(value ?? local);

  function setCode(text: string) {
    const next = normalize(text);
    if (next === code) return;
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }

  function paste(event: ClipboardEvent<HTMLInputElement>) {
    onPaste?.(event);
    if (event.defaultPrevented || props.readOnly) return;
    const digits = event.clipboardData.getData("text").replace(/[^0-9]/g, "");
    event.preventDefault();
    if (!digits) return;
    const { selectionStart, selectionEnd } = event.currentTarget;
    const start = selectionStart ?? code.length;
    setCode(code.slice(0, start) + digits + code.slice(selectionEnd ?? code.length));
    setCursor(Math.min(start + digits.length, slots));
  }

  return (
    <div className={classNames("mp-otp", className)} style={style} data-disabled={props.disabled || undefined}>
      <input
        {...props}
        className="mp-otp__input"
        type="text"
        inputMode={inputMode}
        autoComplete={autoComplete}
        pattern={`[0-9]{${slots}}`}
        value={code}
        onChange={(event) => {
          setCode(event.currentTarget.value);
          setCursor(normalize(event.currentTarget.value.slice(0, event.currentTarget.selectionEnd ?? undefined)).length);
          onChange?.(event);
        }}
        onPaste={paste}
        onSelect={(event) => {
          setCursor(event.currentTarget.selectionEnd);
          onSelect?.(event);
        }}
      />
      <div className="mp-otp__slots" aria-hidden="true">
        {Array.from({ length: slots }, (_, index) => (
          <span className="mp-otp__slot" data-current={index === Math.min(cursor ?? code.length, slots - 1) || undefined} key={index}>
            {code[index]}
          </span>
        ))}
      </div>
    </div>
  );
}
