import type { ComponentProps } from "react";
import {
  ContextMenu as RadixContextMenu,
  Menubar as RadixMenubar,
  NavigationMenu as RadixNavigationMenu,
} from "radix-ui";
import { classNames } from "./class-name.js";

export function NavigationMenu({ className, ...props }: ComponentProps<typeof RadixNavigationMenu.Root>) {
  return <RadixNavigationMenu.Root className={classNames("mp-navigation-menu", className)} {...props} />;
}

export function NavigationMenuList({ className, ...props }: ComponentProps<typeof RadixNavigationMenu.List>) {
  return <RadixNavigationMenu.List className={classNames("mp-navigation-menu-list", className)} {...props} />;
}

export const NavigationMenuItem = RadixNavigationMenu.Item;

export function NavigationMenuTrigger({ className, ...props }: ComponentProps<typeof RadixNavigationMenu.Trigger>) {
  return <RadixNavigationMenu.Trigger className={classNames("mp-navigation-menu-trigger", className)} {...props} />;
}

export function NavigationMenuContent({ className, ...props }: ComponentProps<typeof RadixNavigationMenu.Content>) {
  return <RadixNavigationMenu.Content className={classNames("mp-navigation-menu-content", className)} {...props} />;
}

export function NavigationMenuLink({ className, ...props }: ComponentProps<typeof RadixNavigationMenu.Link>) {
  return <RadixNavigationMenu.Link className={classNames("mp-navigation-menu-link", className)} {...props} />;
}

export const ContextMenu = RadixContextMenu.Root;

export function ContextMenuTrigger({
  className,
  tabIndex = 0,
  disabled = false,
  onContextMenu,
  onKeyDown,
  ...props
}: ComponentProps<typeof RadixContextMenu.Trigger>) {
  return (
    <RadixContextMenu.Trigger
      className={classNames("mp-context-menu-trigger", className)}
      tabIndex={disabled ? -1 : tabIndex}
      aria-haspopup={disabled ? undefined : "menu"}
      disabled={disabled}
      {...props}
      onContextMenu={(event) => {
        onContextMenu?.(event);
        if (!disabled && !event.defaultPrevented) event.currentTarget.focus({ preventScroll: true });
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (disabled || event.defaultPrevented || !(event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))) return;
        event.preventDefault();
        const trigger = event.currentTarget;
        const { left, bottom } = trigger.getBoundingClientRect();
        trigger.dispatchEvent(new MouseEvent("contextmenu", {
          bubbles: true,
          cancelable: true,
          clientX: left + 4,
          clientY: bottom - 4,
        }));
      }}
    />
  );
}

type ContextMenuContentProps = ComponentProps<typeof RadixContextMenu.Content> & {
  container?: ComponentProps<typeof RadixContextMenu.Portal>["container"];
};

export function ContextMenuContent({ className, container, ...props }: ContextMenuContentProps) {
  return (
    <RadixContextMenu.Portal container={container}>
      <RadixContextMenu.Content className={classNames("mp-popover", "mp-context-menu", className)} {...props} />
    </RadixContextMenu.Portal>
  );
}

export function ContextMenuItem({ className, ...props }: ComponentProps<typeof RadixContextMenu.Item>) {
  return <RadixContextMenu.Item className={classNames("mp-dropdown-menu-item", className)} {...props} />;
}

export function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof RadixContextMenu.Separator>) {
  return <RadixContextMenu.Separator className={classNames("mp-dropdown-menu-separator", className)} {...props} />;
}

export function Menubar({ className, ...props }: ComponentProps<typeof RadixMenubar.Root>) {
  return <RadixMenubar.Root className={classNames("mp-menubar", className)} {...props} />;
}

export const MenubarMenu: typeof RadixMenubar.Menu = RadixMenubar.Menu;

export function MenubarTrigger({ className, ...props }: ComponentProps<typeof RadixMenubar.Trigger>) {
  return <RadixMenubar.Trigger className={classNames("mp-menubar-trigger", className)} {...props} />;
}

type MenubarContentProps = ComponentProps<typeof RadixMenubar.Content> & {
  container?: ComponentProps<typeof RadixMenubar.Portal>["container"];
};

export function MenubarContent({ className, container, align = "start", sideOffset = 5, ...props }: MenubarContentProps) {
  return (
    <RadixMenubar.Portal container={container}>
      <RadixMenubar.Content className={classNames("mp-popover", "mp-menubar-content", className)} align={align} sideOffset={sideOffset} {...props} />
    </RadixMenubar.Portal>
  );
}

export function MenubarItem({ className, ...props }: ComponentProps<typeof RadixMenubar.Item>) {
  return <RadixMenubar.Item className={classNames("mp-dropdown-menu-item", className)} {...props} />;
}

export function MenubarSeparator({ className, ...props }: ComponentProps<typeof RadixMenubar.Separator>) {
  return <RadixMenubar.Separator className={classNames("mp-dropdown-menu-separator", className)} {...props} />;
}
