import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";

const ICON_TILE_VARIANTS = {
  step: { tile: "size-[40px] rounded-[12px]", icon: "size-[20px]" },
  guideline: {
    tile: "size-[44px] rounded-[4px] sm:size-[48px]",
    icon: "size-[22px] sm:size-[24px]",
  },
  order: {
    tile: "size-[40px] rounded-[4px]",
    icon: "size-[20px] sm:size-[22px]",
  },
} as const;

export interface IconTileProps {
  readonly icon: LucideIcon;
  readonly variant: keyof typeof ICON_TILE_VARIANTS;
}

export function IconTile({ icon: Icon, variant }: IconTileProps) {
  const classes = ICON_TILE_VARIANTS[variant];

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center bg-[#f6f3f2] text-[#0a1b13]",
        classes.tile
      )}
    >
      <Icon aria-hidden="true" className={classes.icon} />
    </span>
  );
}
