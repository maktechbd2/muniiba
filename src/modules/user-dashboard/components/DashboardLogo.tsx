import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ASSETS,
  DASHBOARD_ROUTES,
  DASHBOARD_SIZES,
  SHELL_COPY,
} from "../constants";
import { SIDEBAR_FOCUS_CLASSES } from "../styles";

interface DashboardLogoProps {
  readonly className?: string;
}

export function DashboardLogo({ className }: DashboardLogoProps) {
  return (
    <Link
      href={DASHBOARD_ROUTES.HOME}
      aria-label={SHELL_COPY.HOME_ARIA}
      className={cn(
        "relative block aspect-[1600/451] w-[clamp(140px,20dvh,200px)] shrink-0 cursor-pointer rounded-sm transition-opacity hover:opacity-85",
        SIDEBAR_FOCUS_CLASSES,
        className
      )}
    >
      {/* logo2 is dark green, so it is turned white on the dark sidebar. */}
      <Image
        src={DASHBOARD_ASSETS.LOGO}
        alt={SHELL_COPY.BRAND_NAME}
        fill
        loading="eager"
        sizes={DASHBOARD_SIZES.LOGO_SIZES}
        className="object-contain object-left brightness-0 invert"
      />
    </Link>
  );
}
