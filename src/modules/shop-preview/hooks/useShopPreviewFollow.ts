"use client";

import { useCallback, useState } from "react";
import { SHOP_PREVIEW_COUNTS } from "../constants";

export interface UseShopPreviewFollowResult {
  readonly isFollowing: boolean;
  readonly followerCount: number;
  readonly toggleFollow: () => void;
}

export function useShopPreviewFollow(
  initialFollowers: number
): UseShopPreviewFollowResult {
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = useCallback(() => {
    setIsFollowing((previous) => !previous);
  }, []);

  const followerCount = isFollowing
    ? initialFollowers + SHOP_PREVIEW_COUNTS.FOLLOWER_DELTA
    : initialFollowers;

  return { isFollowing, followerCount, toggleFollow };
}
