"use client";

import { DASHBOARD_IDS, LISTINGS_COPY } from "../constants";
import { DEMO_LISTINGS } from "../data";
import { useMyListings } from "../hooks/useMyListings";
import { getListingImageLoading } from "../listings-utils";
import type { Listing } from "../types";
import { DashboardPageHeader } from "./DashboardPageHeader";
import { DeleteListingDialog } from "./DeleteListingDialog";
import { EditListingDialog } from "./EditListingDialog";
import { ListingCard, type ListingActions } from "./ListingCard";
import { ListingFilter } from "./ListingFilter";
import {
  NoListingsState,
  NoMatchingListingsState,
} from "./ListingsEmptyState";

type MyListings = ReturnType<typeof useMyListings>;

function ListingsGrid({
  listings,
  ...actions
}: ListingActions & { readonly listings: readonly Listing[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 @min-[560px]:grid-cols-2 @min-[560px]:gap-x-5 @min-[560px]:gap-y-[19px] @min-[900px]:grid-cols-3 @min-[1300px]:grid-cols-4">
      {listings.map((listing, index) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          imageLoading={getListingImageLoading(index)}
          {...actions}
        />
      ))}
    </div>
  );
}

function ListingsContent({ state }: { readonly state: MyListings }) {
  if (!state.hasListings) {
    return <NoListingsState />;
  }
  if (!state.hasVisibleListings) {
    return <NoMatchingListingsState onShowAll={state.showAll} />;
  }
  return (
    <ListingsGrid
      key={state.category}
      listings={state.visibleListings}
      onEdit={state.editDialog.open}
      onDelete={state.deleteDialog.open}
    />
  );
}

interface MyListingsPageProps {
  readonly listings?: readonly Listing[];
}

export function MyListingsPage({
  listings = DEMO_LISTINGS,
}: MyListingsPageProps) {
  const state = useMyListings(listings);

  return (
    <>
      <DashboardPageHeader
        headingId={DASHBOARD_IDS.LISTINGS_HEADING}
        title={LISTINGS_COPY.HEADING}
        subtitle={LISTINGS_COPY.SUBTITLE}
        action={
          state.hasListings && (
            <ListingFilter
              category={state.category}
              categories={state.categories}
              onChange={state.selectCategory}
            />
          )
        }
      />
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
      <div className="@container mt-5 sm:mt-[30px]">
        <ListingsContent state={state} />
      </div>
      <EditListingDialog
        listing={state.editDialog.target}
        categories={state.categories}
        onSave={state.saveListing}
        onOpenChange={state.editDialog.handleOpenChange}
      />
      <DeleteListingDialog
        listing={state.deleteDialog.target}
        onConfirm={state.confirmDelete}
        onClose={state.deleteDialog.close}
        onOpenChange={state.deleteDialog.handleOpenChange}
      />
    </>
  );
}
