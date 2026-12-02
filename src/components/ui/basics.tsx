import { createElement } from "react";
import type { ComponentProps, HTMLAttributes, JSX, ReactElement, Ref } from "react";
import { Separator as RadixSeparator, Slot } from "radix-ui";
import { classNames } from "./class-name.js";

type ButtonStyle = {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "icon";
};

export type ButtonProps = ButtonStyle & (
  | (ComponentProps<"button"> & { asChild?: false })
  | (ComponentProps<typeof Slot.Root> & { asChild: true; children: ReactElement })
);

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const classes = classNames("mp-button", `mp-button--${variant}`, `mp-button--${size}`, className);
  if (props.asChild) {
    const { asChild, ...slotProps } = props;
    return <Slot.Root className={classes} {...slotProps} />;
  }

  const { asChild, type = "button", ...buttonProps } = props;
  return <button type={type} className={classes} {...buttonProps} />;
}

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={classNames("mp-label", className)} {...props} />;
}

export function Separator({
  className,
  decorative = true,
  ...props
}: ComponentProps<typeof RadixSeparator.Root>) {
  return (
    <RadixSeparator.Root
      decorative={decorative}
      className={classNames("mp-separator", className)}
      {...props}
    />
  );
}

const typographyTags = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  p: "p",
  muted: "p",
  small: "small",
  code: "code",
} satisfies Record<string, keyof JSX.IntrinsicElements>;

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  ref?: Ref<HTMLElement>;
  variant?: keyof typeof typographyTags;
};

export function Typography({ className, variant = "p", ...props }: TypographyProps): ReactElement {
  return createElement(typographyTags[variant], {
    ...props,
    className: classNames("mp-typography", `mp-typography--${variant}`, className),
  });
}

export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return <input type={type} className={classNames("mp-input", className)} {...props} />;
}

export type BadgeProps = ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline";
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={classNames("mp-badge", `mp-badge--${variant}`, className)} {...props} />;
}
