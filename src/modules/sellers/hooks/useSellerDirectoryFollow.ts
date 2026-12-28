"use client";

import { useCallback, useState } from "react";
import type { SellerDirectoryEntry, SellerFollowAnnouncement } from "../types";
import { toggleSellerIdInSet } from "../utils";

interface SellerFollowState {
  readonly followedIds: ReadonlySet<string>;
  readonly lastAnnouncement: SellerFollowAnnouncement | null;
}

export interface UseSellerDirectoryFollowResult {
  readonly followedCount: number;
  readonly lastAnnouncement: SellerFollowAnnouncement | null;
  readonly isFollowing: (sellerId: string) => boolean;
  readonly toggleFollow: (seller: SellerDirectoryEntry) => void;
}

function createInitialFollowState(): SellerFollowState {
  return {
    followedIds: new Set(),
    lastAnnouncement: null,
  };
}

export function useSellerDirectoryFollow(): UseSellerDirectoryFollowResult {
  const [state, setState] = useState<SellerFollowState>(
    createInitialFollowState
  );

  const toggleFollow = useCallback((seller: SellerDirectoryEntry) => {
    setState((current) => {
      const nextIds = toggleSellerIdInSet(current.followedIds, seller.id);
      return {
        followedIds: nextIds,
        lastAnnouncement: {
          sellerName: seller.name,
          isNowFollowing: nextIds.has(seller.id),
        },
      };
    });
  }, []);

  const isFollowing = useCallback(
    (sellerId: string) => state.followedIds.has(sellerId),
    [state.followedIds]
  );

  return {
    followedCount: state.followedIds.size,
    lastAnnouncement: state.lastAnnouncement,
    isFollowing,
    toggleFollow,
  };
}
