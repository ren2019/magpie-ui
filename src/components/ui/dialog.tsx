import type { ComponentProps } from "react";
import { Dialog as RadixDialog } from "radix-ui";
import { Button } from "./basics.js";
import { classNames } from "./class-name.js";

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

type DialogContentProps = ComponentProps<typeof RadixDialog.Content> & {
  closeLabel?: string;
  container?: ComponentProps<typeof RadixDialog.Portal>["container"];
};

export function DialogContent({
  className,
  children,
  closeLabel = "Close dialog",
  container,
  ...props
}: DialogContentProps) {
  return (
    <RadixDialog.Portal container={container}>
      <RadixDialog.Overlay className="mp-dialog-overlay" />
      <RadixDialog.Content className={classNames("mp-dialog", className)} {...props}>
        {children}
        <RadixDialog.Close asChild>
          <Button variant="ghost" size="icon" aria-label={closeLabel} className="mp-dialog__close">
            <span className="mp-cross" aria-hidden="true" />
          </Button>
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={classNames("mp-dialog__title", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={classNames("mp-dialog__description", className)} {...props} />;
}
