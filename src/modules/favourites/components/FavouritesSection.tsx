"use client";

import { ProductCard } from "@/modules/landing/components/ProductCard";
import {
  FRAUNCES_VARIATION_STYLE,
  LANDING_ROUTES,
} from "@/modules/landing/constants";
import type { LandingProductCard } from "@/modules/landing/types";
import { Breadcrumb } from "@/shared/ui";
import {
  FAVOURITES_COPY,
  FAVOURITES_COUNTS,
  FAVOURITES_IDS,
} from "../constants";
import { formatFavouritesCount } from "../utils";
import {
  NoFavouritesState,
  NoMatchingFavouritesState,
} from "./FavouritesEmptyState";

const FAVOURITES_BREADCRUMB_ITEMS = [
  { label: FAVOURITES_COPY.BREADCRUMB_HOME, href: LANDING_ROUTES.HOME },
  { label: FAVOURITES_COPY.BREADCRUMB_CURRENT },
] as const;

interface FavouritesGridProps {
  readonly products: readonly LandingProductCard[];
  readonly isFavourite: (productId: string) => boolean;
  readonly onToggleFavourite: (productId: string) => void;
  readonly onAddToBag: (productId: string, title: string) => void;
}

export interface FavouritesSectionProps extends FavouritesGridProps {
  readonly hasFavourites: boolean;
  readonly onClearFilters: () => void;
}

function FavouritesIntro() {
  return (
    <div className="flex flex-col gap-[12px] text-[#1e2621] sm:gap-[16px]">
      <h1
        id={FAVOURITES_IDS.HEADING}
        className="font-[family-name:var(--font-fraunces)] text-[28px] font-semibold leading-[1.25] sm:text-[32px] xl:text-[36px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {FAVOURITES_COPY.HEADING}
      </h1>
      <p className="font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] sm:text-[18px] xl:text-[20px]">
        {FAVOURITES_COPY.SUBTITLE}
      </p>
    </div>
  );
}

function FavouritesGrid({
  products,
  isFavourite,
  onToggleFavourite,
  onAddToBag,
}: FavouritesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-[20px] gap-y-[30px] min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-y-[46px]">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={isFavourite(product.id)}
          onToggleWishlist={onToggleFavourite}
          onAddToBag={onAddToBag}
        />
      ))}
    </div>
  );
}

function FavouritesResults({
  hasFavourites,
  onClearFilters,
  ...gridProps
}: FavouritesSectionProps) {
  if (!hasFavourites) {
    return <NoFavouritesState />;
  }
  if (gridProps.products.length === FAVOURITES_COUNTS.EMPTY) {
    return <NoMatchingFavouritesState onClearFilters={onClearFilters} />;
  }
  return <FavouritesGrid {...gridProps} />;
}

export function FavouritesSection(props: FavouritesSectionProps) {
  return (
    <section
      id={FAVOURITES_IDS.SECTION}
      aria-labelledby={FAVOURITES_IDS.HEADING}
      className="mx-auto w-full max-w-[1536px] px-4 pt-[24px] pb-[48px] sm:px-6 sm:pt-[32px] sm:pb-[56px] xl:px-10 xl:pt-[40px] xl:pb-[67px] 2xl:px-0"
      data-node-id="99:18478"
    >
      <Breadcrumb items={FAVOURITES_BREADCRUMB_ITEMS} className="mb-4 sm:mb-5" />
      <FavouritesIntro />
      <p role="status" className="sr-only">
        {formatFavouritesCount(props.products.length)}
      </p>
      <div className="mt-[28px] sm:mt-[32px] xl:mt-[40px]">
        <FavouritesResults {...props} />
      </div>
    </section>
  );
}
