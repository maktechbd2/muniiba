import { LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { ABOUT_ASSETS } from "./constants";
import type { AboutCollagePhoto, AboutStat } from "./types";

export const ABOUT_STATS: readonly AboutStat[] = [
  { value: "98%", label: "success ratio" },
  { value: "500+", label: "Customer" },
];

export const ABOUT_COLLAGE_PHOTOS: readonly AboutCollagePhoto[] = [
  {
    slot: "workspace",
    src: ABOUT_ASSETS.TEAM_WORKSPACE,
    alt: "Colleagues talking around a shared desk in an open workspace",
  },
  {
    slot: "boardroom",
    src: ABOUT_ASSETS.TEAM_BOARDROOM,
    alt: "Team listening to a presentation around a boardroom table",
  },
  {
    slot: "planning",
    src: ABOUT_ASSETS.TEAM_PLANNING,
    alt: "Two women planning together at a computer",
  },
  {
    slot: "review",
    src: ABOUT_ASSETS.TEAM_REVIEW,
    alt: "Four teammates reviewing work on a screen",
  },
  {
    slot: "celebration",
    src: ABOUT_ASSETS.TEAM_CELEBRATION,
    alt: "Team celebrating with raised hands in an office",
  },
];

/** Same destinations as the footer: Abayas has its own page. */
export const ABOUT_NAV_CATEGORY_LINKS: Readonly<Record<string, string>> = {
  ...Object.fromEntries(
    NAV_CATEGORIES.map(({ slug }) => [
      slug,
      `${LANDING_ROUTES.CATEGORY_PREFIX}${slug}`,
    ])
  ),
  abayas: LANDING_ROUTES.ABAYAS,
};
