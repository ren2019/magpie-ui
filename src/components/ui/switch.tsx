import type { ComponentProps } from "react";
import { Switch as RadixSwitch } from "radix-ui";
import { classNames } from "./class-name.js";

export function Switch({ className, ...props }: ComponentProps<typeof RadixSwitch.Root>) {
  return (
    <RadixSwitch.Root className={classNames("mp-switch", className)} {...props}>
      <RadixSwitch.Thumb className="mp-switch__thumb" />
    </RadixSwitch.Root>
  );
}
