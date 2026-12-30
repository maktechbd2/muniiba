import Link from "next/link";
import {
  BellDot,
  DollarSign,
  Heart,
  MessageCircle,
  PackageArrowBendUpLeft,
  Plus,
  ReceiptText,
  ShoppingBag,
  Star,
  Tag,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, SHELL_COPY } from "../constants";
import { SIDEBAR_NAV_ITEMS } from "../data";
import {
  ICON_CLASSES,
  NAV_ITEM_ACTIVE_CLASSES,
  NAV_ITEM_IDLE_CLASSES,
} from "../styles";
import type { SidebarIconKey, SidebarNavItem } from "../types";
import { isActiveNavPath } from "../utils";

const SIDEBAR_ICONS: Readonly<Record<SidebarIconKey, LucideIcon>> = {
  orders: ShoppingBag,
  likes: Heart,
  following: UsersRound,
  reviews: Star,
  listings: Tag,
  addListing: Plus,
  sales: ReceiptText,
  earnings: DollarSign,
  messages: MessageCircle,
  profile: UserRound,
  returns: PackageArrowBendUpLeft,
  promo: Tag,
  notifications: BellDot,
};

function NavItemContent({ item }: { readonly item: SidebarNavItem }) {
  const Icon = SIDEBAR_ICONS[item.iconKey];
  return (
    <>
      <Icon
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className={ICON_CLASSES}
      />
      <span>{item.label}</span>
    </>
  );
}

function UnavailableNavItem({ item }: { readonly item: SidebarNavItem }) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={SHELL_COPY.COMING_SOON}
      className={cn(NAV_ITEM_IDLE_CLASSES, "cursor-not-allowed")}
    >
      <NavItemContent item={item} />
    </button>
  );
}

interface NavLinkProps {
  readonly item: SidebarNavItem;
  readonly href: string;
  readonly isActive: boolean;
  readonly onNavigate?: () => void;
}

function NavLink({ item, href, isActive, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={
        isActive
          ? NAV_ITEM_ACTIVE_CLASSES
          : cn(NAV_ITEM_IDLE_CLASSES, "cursor-pointer")
      }
    >
      <NavItemContent item={item} />
    </Link>
  );
}

interface SidebarNavProps {
  readonly pathname: string;
  readonly onNavigate?: () => void;
}

function NavItem({
  item,
  pathname,
  onNavigate,
}: SidebarNavProps & { readonly item: SidebarNavItem }) {
  if (item.href === null) {
    return <UnavailableNavItem item={item} />;
  }
  return (
    <NavLink
      item={item}
      href={item.href}
      isActive={isActiveNavPath(item.href, pathname)}
      onNavigate={onNavigate}
    />
  );
}

export function SidebarNav({ pathname, onNavigate }: SidebarNavProps) {
  return (
    <nav
      aria-label={SHELL_COPY.NAV_HEADING}
      className="-mr-2 flex min-h-[240px] flex-col gap-1 overflow-y-auto pr-2 [scrollbar-color:#5e7563_transparent] [scrollbar-width:thin]"
    >
      <p className="pr-[18px] pl-[10px] text-[16px] leading-6 text-[#bababa]">
        {SHELL_COPY.NAV_HEADING}
      </p>
      <ul className="flex flex-col gap-1 pt-[7px]">
        {SIDEBAR_NAV_ITEMS.map((item) => (
          <li key={item.iconKey}>
            <NavItem item={item} pathname={pathname} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
