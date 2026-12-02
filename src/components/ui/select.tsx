import type { ComponentProps } from "react";
import { Select as RadixSelect } from "radix-ui";
import { classNames } from "./class-name.js";

export const Select = RadixSelect.Root;
export const SelectValue = RadixSelect.Value;

export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof RadixSelect.Trigger>) {
  return (
    <RadixSelect.Trigger className={classNames("mp-select-trigger", className)} {...props}>
      {children}
      <RadixSelect.Icon asChild>
        <span className="mp-chevron" />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
}

type SelectContentProps = ComponentProps<typeof RadixSelect.Content> & {
  container?: ComponentProps<typeof RadixSelect.Portal>["container"];
};

export function SelectContent({
  className,
  children,
  container,
  position = "popper",
  sideOffset = 6,
  ...props
}: SelectContentProps) {
  return (
    <RadixSelect.Portal container={container}>
      <RadixSelect.Content
        className={classNames("mp-popover", "mp-select-content", className)}
        position={position}
        sideOffset={sideOffset}
        {...props}
      >
        <RadixSelect.ScrollUpButton className="mp-select-scroll">
          <span className="mp-chevron mp-chevron--up" aria-hidden="true" />
        </RadixSelect.ScrollUpButton>
        <RadixSelect.Viewport>{children}</RadixSelect.Viewport>
        <RadixSelect.ScrollDownButton className="mp-select-scroll">
          <span className="mp-chevron" aria-hidden="true" />
        </RadixSelect.ScrollDownButton>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof RadixSelect.Item>) {
  return (
    <RadixSelect.Item className={classNames("mp-select-item", className)} {...props}>
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      <RadixSelect.ItemIndicator className="mp-check" aria-hidden="true" />
    </RadixSelect.Item>
  );
}
