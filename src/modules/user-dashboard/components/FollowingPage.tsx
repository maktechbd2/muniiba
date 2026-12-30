"use client";

import { DASHBOARD_IDS, FOLLOWING_COPY } from "../constants";
import { DEMO_FOLLOWED_SELLERS } from "../data";
import { useFollowing } from "../hooks/useFollowing";
import type { FollowedSeller } from "../types";
import { DashboardPageHeader } from "./DashboardPageHeader";
import { FollowedSellerCard, type FollowAction } from "./FollowedSellerCard";
import { FollowingEmptyState } from "./FollowingEmptyState";

interface FollowingGridProps {
  readonly sellers: readonly FollowedSeller[];
  readonly isFollowing: (sellerId: string) => boolean;
  readonly onToggleFollow: FollowAction;
}

function FollowingGrid({
  sellers,
  isFollowing,
  onToggleFollow,
}: FollowingGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 @min-[520px]:grid-cols-2 @min-[780px]:grid-cols-3 @min-[1040px]:grid-cols-4 @min-[1320px]:grid-cols-5 @min-[1320px]:gap-x-[17px] @min-[1320px]:gap-y-[25px]">
      {sellers.map((seller) => (
        <FollowedSellerCard
          key={seller.id}
          seller={seller}
          isFollowing={isFollowing(seller.id)}
          onToggleFollow={onToggleFollow}
        />
      ))}
    </div>
  );
}

interface FollowingPageProps {
  readonly sellers?: readonly FollowedSeller[];
}

export function FollowingPage({
  sellers = DEMO_FOLLOWED_SELLERS,
}: FollowingPageProps) {
  const following = useFollowing(sellers);

  return (
    <>
      <DashboardPageHeader
        headingId={DASHBOARD_IDS.FOLLOWING_HEADING}
        title={FOLLOWING_COPY.HEADING}
        subtitle={FOLLOWING_COPY.SUBTITLE}
      />
      <p role="status" className="sr-only">
        {following.announcement}
      </p>
      <div className="@container mt-6 sm:mt-8 xl:mt-9">
        {following.hasSellers ? (
          <FollowingGrid
            sellers={following.visibleSellers}
            isFollowing={following.isFollowing}
            onToggleFollow={following.toggleFollow}
          />
        ) : (
          <FollowingEmptyState />
        )}
      </div>
    </>
  );
}
