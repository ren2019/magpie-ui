import type { ComponentProps } from "react";
import {
  AlertDialog as RadixAlertDialog,
  Dialog as RadixDialog,
  Popover as RadixPopover,
  Tooltip as RadixTooltip,
} from "radix-ui";
import { DialogContent, DialogDescription, DialogTitle } from "./dialog.js";
import { classNames } from "./class-name.js";

export const TooltipProvider = RadixTooltip.Provider;
export const Tooltip = RadixTooltip.Root;
export const TooltipTrigger = RadixTooltip.Trigger;

type TooltipContentProps = ComponentProps<typeof RadixTooltip.Content> & {
  container?: ComponentProps<typeof RadixTooltip.Portal>["container"];
};

export function TooltipContent({ className, container, sideOffset = 6, ...props }: TooltipContentProps) {
  return (
    <RadixTooltip.Portal container={container}>
      <RadixTooltip.Content className={classNames("mp-tooltip", className)} sideOffset={sideOffset} {...props} />
    </RadixTooltip.Portal>
  );
}

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

type SheetContentProps = ComponentProps<typeof DialogContent> & { side?: "start" | "end" };

export function SheetContent({ className, side = "end", ...props }: SheetContentProps) {
  return <DialogContent className={classNames("mp-sheet", className)} {...props} data-side={side} />;
}

export const AlertDialog = RadixAlertDialog.Root;
export const AlertDialogTrigger = RadixAlertDialog.Trigger;
export const AlertDialogAction = RadixAlertDialog.Action;
export const AlertDialogCancel = RadixAlertDialog.Cancel;

type AlertDialogContentProps = ComponentProps<typeof RadixAlertDialog.Content> & {
  container?: ComponentProps<typeof RadixAlertDialog.Portal>["container"];
};

export function AlertDialogContent({ className, container, ...props }: AlertDialogContentProps) {
  return (
    <RadixAlertDialog.Portal container={container}>
      <RadixAlertDialog.Overlay className="mp-dialog-overlay" />
      <RadixAlertDialog.Content className={classNames("mp-dialog", "mp-alert-dialog", className)} {...props} />
    </RadixAlertDialog.Portal>
  );
}

export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof RadixAlertDialog.Title>) {
  return <RadixAlertDialog.Title className={classNames("mp-dialog__title", className)} {...props} />;
}

export function AlertDialogDescription({ className, ...props }: ComponentProps<typeof RadixAlertDialog.Description>) {
  return <RadixAlertDialog.Description className={classNames("mp-dialog__description", className)} {...props} />;
}

export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverAnchor = RadixPopover.Anchor;
export const PopoverClose = RadixPopover.Close;

type PopoverContentProps = ComponentProps<typeof RadixPopover.Content> & {
  container?: ComponentProps<typeof RadixPopover.Portal>["container"];
};

export function PopoverContent({ className, container, sideOffset = 6, ...props }: PopoverContentProps) {
  return (
    <RadixPopover.Portal container={container}>
      <RadixPopover.Content className={classNames("mp-popover", "mp-popover-panel", className)} sideOffset={sideOffset} {...props} />
    </RadixPopover.Portal>
  );
}
