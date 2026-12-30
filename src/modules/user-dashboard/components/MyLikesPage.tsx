"use client";

import type { LandingProductCard } from "@/modules/landing/types";
import { DASHBOARD_IDS, LIKES_COPY } from "../constants";
import { useMyLikes } from "../hooks/useMyLikes";
import { getLikeImageLoading } from "../utils";
import { AddedToBagToast } from "./AddedToBagToast";
import { DashboardPageHeader } from "./DashboardPageHeader";
import { LikedProductCard, type LikedProductActions } from "./LikedProductCard";
import { LikesEmptyState } from "./LikesEmptyState";

interface LikesGridProps extends LikedProductActions {
  readonly products: readonly LandingProductCard[];
}

function LikesGrid({ products, ...actions }: LikesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-7 @min-[360px]:grid-cols-2 @min-[640px]:grid-cols-3 @min-[640px]:gap-x-5 @min-[640px]:gap-y-9 @min-[960px]:grid-cols-4 @min-[1280px]:grid-cols-5 @min-[1280px]:gap-y-[46px]">
      {products.map((product, index) => (
        <LikedProductCard
          key={product.id}
          product={product}
          imageLoading={getLikeImageLoading(index)}
          {...actions}
        />
      ))}
    </div>
  );
}

export function MyLikesPage() {
  const myLikes = useMyLikes();

  return (
    <>
      <DashboardPageHeader
        headingId={DASHBOARD_IDS.LIKES_HEADING}
        title={LIKES_COPY.HEADING}
        subtitle={LIKES_COPY.SUBTITLE}
      />
      <p role="status" className="sr-only">
        {myLikes.countLabel}
      </p>
      <div className="@container mt-6 sm:mt-8 xl:mt-10">
        {myLikes.hasLikes ? (
          <LikesGrid
            products={myLikes.likes}
            onRemove={myLikes.removeLike}
            onAddToBag={myLikes.addLikeToBag}
          />
        ) : (
          <LikesEmptyState />
        )}
      </div>
      <AddedToBagToast
        title={myLikes.addedTitle}
        onDismiss={myLikes.dismissAdded}
      />
    </>
  );
}
