import type { ComponentProps } from "react";
import {
  Accordion as RadixAccordion,
  Collapsible as RadixCollapsible,
  Direction as RadixDirection,
  ScrollArea as RadixScrollArea,
  Tabs as RadixTabs,
} from "radix-ui";
import { classNames } from "./class-name.js";

export function Breadcrumb({ className, "aria-label": label = "Breadcrumb", ...props }: ComponentProps<"nav">) {
  return <nav className={classNames("mp-breadcrumb", className)} aria-label={label} {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={classNames("mp-breadcrumb-list", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={classNames("mp-breadcrumb-item", className)} {...props} />;
}

export function BreadcrumbLink({ className, ...props }: ComponentProps<"a">) {
  return <a className={classNames("mp-breadcrumb-link", className)} {...props} />;
}

export function BreadcrumbPage(props: ComponentProps<"span">) {
  return <span aria-current="page" {...props} />;
}

export function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">) {
  return (
    <li className={classNames("mp-breadcrumb-separator", className)} {...props} aria-hidden="true">
      {children ?? <span className="mp-chevron" />}
    </li>
  );
}

export function Sidebar({ className, "aria-label": label = "Sidebar", ...props }: ComponentProps<"nav">) {
  return <nav className={classNames("mp-sidebar", className)} aria-label={label} {...props} />;
}

export function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-sidebar-group", className)} {...props} />;
}

export function SidebarGroupLabel({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-sidebar-label", className)} {...props} />;
}

export function SidebarLink({ className, ...props }: ComponentProps<"a">) {
  return <a className={classNames("mp-sidebar-link", className)} {...props} />;
}

export const Tabs = RadixTabs.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof RadixTabs.List>) {
  return <RadixTabs.List className={classNames("mp-tabs-list", className)} {...props} />;
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof RadixTabs.Trigger>) {
  return <RadixTabs.Trigger className={classNames("mp-tabs-trigger", className)} {...props} />;
}

export function TabsContent({ className, ...props }: ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={classNames("mp-tabs-content", className)} {...props} />;
}

export const Collapsible = RadixCollapsible.Root;
export const CollapsibleTrigger = RadixCollapsible.Trigger;

export function CollapsibleContent({ className, ...props }: ComponentProps<typeof RadixCollapsible.Content>) {
  return <RadixCollapsible.Content className={classNames("mp-collapsible-content", className)} {...props} />;
}

export function Accordion({ className, ...props }: ComponentProps<typeof RadixAccordion.Root>) {
  return <RadixAccordion.Root className={classNames("mp-accordion", className)} {...props} />;
}

export function AccordionItem({ className, ...props }: ComponentProps<typeof RadixAccordion.Item>) {
  return <RadixAccordion.Item className={classNames("mp-accordion-item", className)} {...props} />;
}

export const AccordionHeader = RadixAccordion.Header;

export function AccordionTrigger({ className, ...props }: ComponentProps<typeof RadixAccordion.Trigger>) {
  return <RadixAccordion.Trigger className={classNames("mp-accordion-trigger", className)} {...props} />;
}

export function AccordionContent({ className, ...props }: ComponentProps<typeof RadixAccordion.Content>) {
  return <RadixAccordion.Content className={classNames("mp-accordion-content", className)} {...props} />;
}

type DirectionProps = ComponentProps<"div"> & { dir: "ltr" | "rtl" };

export const DirectionProvider: typeof RadixDirection.Provider = RadixDirection.Provider;

export function Direction({ dir, ...props }: DirectionProps) {
  return (
    <DirectionProvider dir={dir}>
      <div dir={dir} {...props} />
    </DirectionProvider>
  );
}

type ScrollAreaProps = ComponentProps<typeof RadixScrollArea.Root> & {
  orientation?: "horizontal" | "vertical" | "both";
  viewportLabel?: string;
};

export function ScrollArea({
  className,
  children,
  orientation = "vertical",
  viewportLabel = "Scrollable content",
  ...props
}: ScrollAreaProps) {
  return (
    <RadixScrollArea.Root className={classNames("mp-scroll-area", className)} {...props}>
      <RadixScrollArea.Viewport className="mp-scroll-viewport" tabIndex={0} role="region" aria-label={viewportLabel}>
        {children}
      </RadixScrollArea.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      <RadixScrollArea.Corner />
    </RadixScrollArea.Root>
  );
}

export function ScrollBar({ className, ...props }: ComponentProps<typeof RadixScrollArea.Scrollbar>) {
  return (
    <RadixScrollArea.Scrollbar className={classNames("mp-scroll-bar", className)} {...props}>
      <RadixScrollArea.Thumb className="mp-scroll-thumb" />
    </RadixScrollArea.Scrollbar>
  );
}

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd className={classNames("mp-kbd", className)} {...props} />;
}
