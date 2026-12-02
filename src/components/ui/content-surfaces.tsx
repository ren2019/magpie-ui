import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { AspectRatio as RadixAspectRatio, Avatar as RadixAvatar, HoverCard as RadixHoverCard } from "radix-ui";
import { Button } from "./basics.js";
import { classNames } from "./class-name.js";
import { DialogContent } from "./dialog.js";

export {
  Dialog as Drawer,
  DialogTrigger as DrawerTrigger,
  DialogClose as DrawerClose,
  DialogTitle as DrawerTitle,
  DialogDescription as DrawerDescription,
} from "./dialog.js";

export function DrawerContent({ className, closeLabel = "Close drawer", ...props }: ComponentProps<typeof DialogContent>) {
  return <DialogContent className={classNames("mp-drawer", className)} closeLabel={closeLabel} {...props} />;
}

export function Avatar({ className, ...props }: ComponentProps<typeof RadixAvatar.Root>) {
  return <RadixAvatar.Root className={classNames("mp-avatar", className)} {...props} />;
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof RadixAvatar.Image>) {
  return <RadixAvatar.Image className={classNames("mp-avatar__image", className)} {...props} />;
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof RadixAvatar.Fallback>) {
  return <RadixAvatar.Fallback className={classNames("mp-avatar__fallback", className)} {...props} />;
}

export function AspectRatio({ className, ratio = 1, ...props }: ComponentProps<typeof RadixAspectRatio.Root>) {
  return <RadixAspectRatio.Root className={classNames("mp-aspect-ratio", className)} ratio={ratio} {...props} />;
}

export const HoverCard = RadixHoverCard.Root;
export const HoverCardTrigger = RadixHoverCard.Trigger;

type HoverCardContentProps = ComponentProps<typeof RadixHoverCard.Content> &
  Pick<ComponentProps<typeof RadixHoverCard.Portal>, "container">;

export function HoverCardContent({ className, container, sideOffset = 7, ...props }: HoverCardContentProps) {
  return (
    <RadixHoverCard.Portal container={container}>
      <RadixHoverCard.Content className={classNames("mp-popover", "mp-hover-card", className)} sideOffset={sideOffset} {...props} />
    </RadixHoverCard.Portal>
  );
}

export type CarouselItem = {
  id: string;
  content: ReactNode;
};

export type CarouselProps = Omit<ComponentProps<"section">, "children"> & {
  items: readonly CarouselItem[];
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  loop?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  renderPosition?: (position: number, total: number) => string;
};

export function Carousel({
  className,
  items,
  activeIndex,
  defaultActiveIndex = 0,
  onActiveIndexChange,
  loop = false,
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  renderPosition = (position, total) => `${position} of ${total}`,
  "aria-label": label = "Carousel",
  ...props
}: CarouselProps) {
  const [initialIndex, setInitialIndex] = useState(defaultActiveIndex);
  const count = items.length;
  const last = count - 1;
  const index = Math.max(0, Math.min(last, Math.trunc(activeIndex ?? initialIndex) || 0));
  const active = items[index];

  function select(next: number) {
    const normalized = loop && count > 0 ? ((next % count) + count) % count : Math.max(0, Math.min(last, next));
    if (!active || normalized === index) return;
    if (activeIndex === undefined) setInitialIndex(normalized);
    onActiveIndexChange?.(normalized);
  }

  return (
    <section className={classNames("mp-carousel", className)} aria-label={label} aria-roledescription="carousel" {...props}>
      <div
        className="mp-carousel__viewport"
        tabIndex={active ? 0 : undefined}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !active) return;
          const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
          if (event.key === "ArrowLeft") select(index + (rtl ? 1 : -1));
          else if (event.key === "ArrowRight") select(index + (rtl ? -1 : 1));
          else if (event.key === "Home") select(0);
          else if (event.key === "End") select(last);
          else return;
          event.preventDefault();
        }}
      >
        {active && (
          <div role="group" aria-roledescription="slide" aria-label={renderPosition(index + 1, count)} key={active.id}>
            {active.content}
          </div>
        )}
      </div>
      {active && (
        <div className="mp-carousel__controls">
          <Button variant="outline" size="sm" onClick={() => select(index - 1)} disabled={count < 2 || (!loop && index === 0)}>
            {previousLabel}
          </Button>
          <span aria-live="polite">{renderPosition(index + 1, count)}</span>
          <Button variant="outline" size="sm" onClick={() => select(index + 1)} disabled={count < 2 || (!loop && index === last)}>
            {nextLabel}
          </Button>
        </div>
      )}
    </section>
  );
}
