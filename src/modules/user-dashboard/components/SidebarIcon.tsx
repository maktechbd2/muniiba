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
import { DASHBOARD_ICON } from "../constants";
import type { SidebarIconKey } from "../types";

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

interface SidebarIconProps {
  readonly iconKey: SidebarIconKey;
  readonly className: string;
}

export function SidebarIcon({ iconKey, className }: SidebarIconProps) {
  const Icon = SIDEBAR_ICONS[iconKey];
  return (
    <Icon
      aria-hidden
      strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
      className={className}
    />
  );
}
