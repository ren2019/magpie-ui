import type { ComponentProps } from "react";
import { DropdownMenu as RadixDropdownMenu } from "radix-ui";
import { classNames } from "./class-name.js";

export const DropdownMenu = RadixDropdownMenu.Root;
export const DropdownMenuTrigger = RadixDropdownMenu.Trigger;

type DropdownMenuContentProps = ComponentProps<typeof RadixDropdownMenu.Content> & {
  container?: ComponentProps<typeof RadixDropdownMenu.Portal>["container"];
};

export function DropdownMenuContent({
  className,
  container,
  sideOffset = 6,
  ...props
}: DropdownMenuContentProps) {
  return (
    <RadixDropdownMenu.Portal container={container}>
      <RadixDropdownMenu.Content
        className={classNames("mp-popover", "mp-dropdown-menu", className)}
        sideOffset={sideOffset}
        {...props}
      />
    </RadixDropdownMenu.Portal>
  );
}

export function DropdownMenuItem({ className, ...props }: ComponentProps<typeof RadixDropdownMenu.Item>) {
  return <RadixDropdownMenu.Item className={classNames("mp-dropdown-menu-item", className)} {...props} />;
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof RadixDropdownMenu.Separator>) {
  return (
    <RadixDropdownMenu.Separator className={classNames("mp-dropdown-menu-separator", className)} {...props} />
  );
}
