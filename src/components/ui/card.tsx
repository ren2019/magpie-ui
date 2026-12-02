import type { ComponentProps } from "react";
import { classNames } from "./class-name.js";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-card", className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-card__header", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={classNames("mp-card__title", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={classNames("mp-card__description", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-card__content", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-card__footer", className)} {...props} />;
}
