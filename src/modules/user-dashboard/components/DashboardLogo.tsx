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

const LOGO_LAYERS = [
  {
    src: DASHBOARD_ASSETS.LOGO_WORDMARK,
    inset: "inset-[9.5%_5.95%_32.48%_5.31%]",
  },
  {
    src: DASHBOARD_ASSETS.LOGO_RULES,
    inset: "inset-[89.2%_2.87%_9.62%_2.24%]",
  },
  {
    src: DASHBOARD_ASSETS.LOGO_TAGLINE,
    inset: "inset-[82.92%_10.6%_2.99%_10.14%]",
  },
] as const;

interface DashboardLogoProps {
  readonly className?: string;
}

export function DashboardLogo({ className }: DashboardLogoProps) {
  return (
    <Link
      href={DASHBOARD_ROUTES.HOME}
      aria-label={SHELL_COPY.HOME_ARIA}
      className={cn(
        "relative block aspect-[200/56.42] w-[200px] shrink-0 cursor-pointer overflow-clip rounded-sm transition-opacity hover:opacity-85",
        SIDEBAR_FOCUS_CLASSES,
        className
      )}
    >
      {LOGO_LAYERS.map((layer) => (
        <span key={layer.src} className={cn("absolute", layer.inset)}>
          <Image
            src={layer.src}
            alt=""
            fill
            unoptimized
            loading="eager"
            sizes={DASHBOARD_SIZES.LOGO_SIZES}
          />
        </span>
      ))}
    </Link>
  );
}
