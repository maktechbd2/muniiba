"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SHELL_COPY } from "../constants";
import { SIDEBAR_NAV_ITEMS } from "../data";
import {
  NAV_ICON_CLASSES,
  NAV_ITEM_ACTIVE_CLASSES,
  NAV_ITEM_IDLE_CLASSES,
} from "../styles";
import type { SidebarNavItem } from "../types";
import { isActiveNavPath } from "../utils";
import { SidebarIcon } from "./SidebarIcon";

interface NavLinkProps {
  readonly item: SidebarNavItem;
  readonly isActive: boolean;
  readonly onNavigate?: () => void;
}

function NavLink({ item, isActive, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={isActive ? NAV_ITEM_ACTIVE_CLASSES : NAV_ITEM_IDLE_CLASSES}
    >
      <SidebarIcon iconKey={item.iconKey} className={NAV_ICON_CLASSES} />
      <span>{item.label}</span>
    </Link>
  );
}

interface SidebarNavProps {
  readonly onNavigate?: () => void;
}

function NavList({
  pathname,
  onNavigate,
}: SidebarNavProps & { readonly pathname: string | null }) {
  return (
    <ul className="flex min-h-0 flex-1 flex-col gap-[clamp(0px,0.4dvh,4px)]">
      {SIDEBAR_NAV_ITEMS.map((item) => (
        <li key={item.iconKey} className="max-h-12 min-h-0 flex-1 basis-0">
          <NavLink
            item={item}
            isActive={
              pathname !== null && isActiveNavPath(item.href, pathname)
            }
            onNavigate={onNavigate}
          />
        </li>
      ))}
    </ul>
  );
}

function ActiveNavList({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  return <NavList pathname={pathname} onNavigate={onNavigate} />;
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  return (
    <nav
      aria-label={SHELL_COPY.NAV_HEADING}
      className="flex min-h-0 flex-1 flex-col gap-[clamp(4px,1.1dvh,11px)]"
    >
      <p className="shrink-0 pr-[18px] pl-[10px] text-[clamp(13px,2.2dvh,16px)] leading-[1.5] text-[#bababa]">
        {SHELL_COPY.NAV_HEADING}
      </p>
      <Suspense
        fallback={<NavList pathname={null} onNavigate={onNavigate} />}
      >
        <ActiveNavList onNavigate={onNavigate} />
      </Suspense>
    </nav>
  );
}
