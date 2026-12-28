"use client";

import { useCallback, useState } from "react";
import { toggleIdInSet } from "../utils";

export interface UseSellerFollowResult {
  readonly followedCount: number;
  readonly isFollowing: (sellerId: string) => boolean;
  readonly toggleFollow: (sellerId: string) => void;
}

export function useSellerFollow(): UseSellerFollowResult {
  const [followedIds, setFollowedIds] = useState<ReadonlySet<string>>(
    () => new Set()
  );

  const toggleFollow = useCallback((sellerId: string) => {
    setFollowedIds((current) => toggleIdInSet(current, sellerId));
  }, []);

  const isFollowing = useCallback(
    (sellerId: string) => followedIds.has(sellerId),
    [followedIds]
  );

  return {
    followedCount: followedIds.size,
    isFollowing,
    toggleFollow,
  };
}
