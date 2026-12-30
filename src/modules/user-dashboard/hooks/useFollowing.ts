"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { DASHBOARD_RULES } from "../constants";
import { useFollowingStore } from "../following-store";
import { excludeSellers, formatFollowMessage } from "../following-utils";
import type { FollowedSeller } from "../types";

/**
 * Unfollowed sellers stay on screen so the change can be undone. They are
 * dropped when the user leaves, including when Next.js only hides the page.
 */
function useHiddenSellerIds(initialIds: readonly string[]) {
  const [hiddenIds, setHiddenIds] = useState(initialIds);

  useLayoutEffect(
    () => () => setHiddenIds(useFollowingStore.getState().unfollowedIds),
    []
  );

  return hiddenIds;
}

export function useFollowing(sellers: readonly FollowedSeller[]) {
  const unfollowedIds = useFollowingStore((state) => state.unfollowedIds);
  const toggle = useFollowingStore((state) => state.toggle);
  const hiddenIds = useHiddenSellerIds(unfollowedIds);
  const [announcement, setAnnouncement] = useState("");

  const visibleSellers = excludeSellers(sellers, hiddenIds);

  const isFollowing = useCallback(
    (sellerId: string) => !unfollowedIds.includes(sellerId),
    [unfollowedIds]
  );

  const toggleFollow = useCallback(
    ({ id, name }: FollowedSeller) => {
      toggle(id);
      setAnnouncement(formatFollowMessage(name, !isFollowing(id)));
    },
    [isFollowing, toggle]
  );

  return {
    visibleSellers,
    hasSellers: visibleSellers.length > DASHBOARD_RULES.EMPTY_COUNT,
    announcement,
    isFollowing,
    toggleFollow,
  };
}
