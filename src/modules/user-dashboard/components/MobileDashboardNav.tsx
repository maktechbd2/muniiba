"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, SHELL_COPY } from "../constants";
import { useDashboardMenu } from "../hooks/useDashboardMenu";
import { OVERLAY_CLASSES, SIDEBAR_FOCUS_CLASSES } from "../styles";
import { DashboardLogo } from "./DashboardLogo";
import { SidebarContent, type SidebarContentProps } from "./SidebarContent";

const MENU_BUTTON_CLASSES = cn(
  SIDEBAR_FOCUS_CLASSES,
  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[#f3efe4] transition-colors hover:bg-[#34483a]"
);

const MENU_ICON_CLASSES = "size-5 sm:size-6";

function MenuDrawer(sidebarProps: SidebarContentProps) {
  return (
    <Dialog.Content
      aria-describedby={undefined}
      className="fixed inset-y-0 left-0 z-50 w-[280px] max-w-[calc(100%-24px)] overflow-hidden bg-[#2f3d33] outline-none motion-safe:animate-in motion-safe:slide-in-from-left motion-safe:duration-300"
    >
      <Dialog.Title className="sr-only">{SHELL_COPY.MENU_TITLE}</Dialog.Title>
      <Dialog.Close
        aria-label={SHELL_COPY.CLOSE_MENU_ARIA}
        className={cn(MENU_BUTTON_CLASSES, "absolute top-[clamp(10px,2.5dvh,28px)] right-2 z-10")}
      >
        <X
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className={MENU_ICON_CLASSES}
        />
      </Dialog.Close>
      <SidebarContent {...sidebarProps} />
    </Dialog.Content>
  );
}

export function MobileDashboardNav(sidebarProps: SidebarContentProps) {
  const menu = useDashboardMenu();

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-[#2f3d33] px-4 py-3 sm:px-6 lg:hidden">
      <DashboardLogo className="w-[140px] sm:w-[170px]" />
      <Dialog.Root open={menu.isOpen} onOpenChange={menu.setIsOpen}>
        <Dialog.Trigger
          aria-label={SHELL_COPY.OPEN_MENU_ARIA}
          className={MENU_BUTTON_CLASSES}
        >
          <Menu
            aria-hidden
            strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
            className={MENU_ICON_CLASSES}
          />
        </Dialog.Trigger>
        <Dialog.Overlay className={OVERLAY_CLASSES} />
        <MenuDrawer {...sidebarProps} onNavigate={menu.close} />
      </Dialog.Root>
    </header>
  );
}
