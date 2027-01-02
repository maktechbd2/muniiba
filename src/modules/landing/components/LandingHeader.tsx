"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  HEADER_COPY,
  LANDING_ASSETS,
  LANDING_COUNTS,
  LANDING_ROUTES,
  LANDING_SEARCH,
} from "../constants";
import { useStorefrontAccountLinks } from "../hooks/useStorefrontAccountLinks";
import type { LandingNavCategory } from "../types";
import { formatBadgeCounter } from "../utils";
import { StorefrontSellLink } from "./StorefrontSellLink";

export interface LandingHeaderProps {
  readonly draftQuery: string;
  readonly wishlistCount: number;
  readonly bagCount: number;
  readonly isMobileMenuOpen: boolean;
  readonly isWishlistActive?: boolean;
  readonly isCartActive?: boolean;
  readonly categories: readonly LandingNavCategory[];
  readonly activeCategorySlug: string | null;
  readonly categoryLinks?: Readonly<Record<string, string>>;
  readonly onDraftQueryChange: (value: string) => void;
  readonly onSubmitSearch: () => void;
  readonly onToggleMobileMenu: () => void;
  readonly onCloseMobileMenu: () => void;
  readonly onSelectCategory: (slug: string) => void;
  readonly onHomeClick?: () => void;
}

function LabisoHeaderLogo({
  onHomeClick,
}: {
  readonly onHomeClick?: () => void;
}) {
  return (
    <Link
      href={LANDING_ROUTES.HOME}
      aria-label={HEADER_COPY.HOME_ARIA}
      onClick={onHomeClick}
      className="relative block h-[42px] w-[148px] shrink-0 cursor-pointer overflow-clip sm:h-[50px] sm:w-[178px] xl:h-[56.42px] xl:w-[200px]"
    >
      <Image
        src={LANDING_ASSETS.LOGO}
        alt={HEADER_COPY.BRAND_NAME}
        fill
        unoptimized
        priority
        className="object-contain object-left"
      />
    </Link>
  );
}

interface HeaderSearchBarProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onSubmit: () => void;
}

function HeaderSearchBar({ value, onChange, onSubmit }: HeaderSearchBarProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      role="search"
      onSubmit={handleFormSubmit}
      className="order-3 flex h-[44px] w-full items-center overflow-hidden rounded-[7px] border border-[#d7d7da] bg-white transition-colors duration-200 focus-within:border-[#5e7563] lg:order-2 lg:max-w-[440px] xl:max-w-[650px] 2xl:max-w-[805px]"
    >
      <label htmlFor="landing-search-input" className="sr-only">
        {HEADER_COPY.SEARCH_LABEL}
      </label>
      <span className="flex shrink-0 items-center pl-[13px] text-[#202124]/60">
        <Search
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-[16px] shrink-0 sm:size-[18px] xl:size-[20px]"
        />
      </span>
      <input
        id="landing-search-input"
        type="search"
        maxLength={LANDING_SEARCH.MAX_QUERY_LENGTH}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={HEADER_COPY.SEARCH_PLACEHOLDER}
        className="h-full min-w-0 flex-1 bg-transparent px-[12px] font-[family-name:var(--font-inter)] text-[13px] font-normal text-[#1e2621] outline-none placeholder:text-[#202124]/50"
      />
      <button
        type="submit"
        className="flex h-full shrink-0 cursor-pointer items-center justify-center bg-[#2f3d33] px-[17px] font-[family-name:var(--font-inter)] text-[13px] font-bold leading-[19.5px] text-white transition-colors duration-200 hover:bg-[#3e5043]"
      >
        {HEADER_COPY.SEARCH_CTA}
      </button>
    </form>
  );
}

function CounterBadge({ count }: { readonly count: number }) {
  if (count <= LANDING_COUNTS.EMPTY_COUNT) {
    return null;
  }

  return (
    <span className="absolute -right-1.5 -top-1.5 flex min-w-[18px] items-center justify-center rounded-full bg-[#5e7563] px-1 text-[10px] font-semibold leading-[18px] text-white shadow-xs">
      {formatBadgeCounter(count)}
    </span>
  );
}

interface HeaderActionIconProps {
  readonly icon: LucideIcon;
  readonly isActive: boolean;
}

/** Must render inside a `Link`: fills on click while navigating. */
function HeaderActionIcon({ icon: Icon, isActive }: HeaderActionIconProps) {
  const { pending } = useLinkStatus();
  const fillClasses =
    isActive || pending
      ? "fill-[#5e7563] text-[#5e7563] [&_circle]:fill-none"
      : "";

  return (
    <Icon
      aria-hidden="true"
      strokeWidth={1.75}
      className={`size-[22px] shrink-0 transition-colors duration-200 sm:size-[25px] xl:size-[27px] ${fillClasses}`}
    />
  );
}

interface HeaderActionLinkProps extends HeaderActionIconProps {
  readonly href: string;
  readonly label: string;
  readonly count: number;
}

function getHeaderActionAriaLabel(
  label: string,
  count: number,
  isActive: boolean
): string {
  if (isActive || count <= LANDING_COUNTS.EMPTY_COUNT) {
    return label;
  }

  return `${label}, ${formatBadgeCounter(count)}`;
}

function HeaderActionLink({
  href,
  label,
  count,
  icon,
  isActive,
}: HeaderActionLinkProps) {
  return (
    <Link
      href={href}
      aria-label={getHeaderActionAriaLabel(label, count, Boolean(isActive))}
      aria-current={isActive ? "page" : undefined}
      className="relative flex size-[30px] cursor-pointer items-center justify-center text-[#1e2621] transition-transform duration-200 hover:scale-110 hover:text-[#5e7563]"
    >
      <HeaderActionIcon icon={icon} isActive={isActive} />
      {!isActive && <CounterBadge count={count} />}
    </Link>
  );
}

interface MobileNavDrawerProps {
  readonly isOpen: boolean;
  readonly categories: readonly LandingNavCategory[];
  readonly activeCategorySlug: string | null;
  readonly categoryLinks?: Readonly<Record<string, string>>;
  readonly onClose: () => void;
  readonly onSelectCategory: (slug: string) => void;
  readonly onHomeClick?: () => void;
  readonly isAuthenticated: boolean;
}

function MobileNavDrawer({
  isOpen,
  categories,
  activeCategorySlug,
  categoryLinks,
  onClose,
  onSelectCategory,
  onHomeClick,
  isAuthenticated,
}: MobileNavDrawerProps) {
  if (!isOpen) {
    return null;
  }

  const handleCategoryClick = (slug: string) => {
    onSelectCategory(slug);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={HEADER_COPY.MOBILE_MENU_DIALOG_ARIA}
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-200 lg:hidden"
    >
      <div className="flex h-full w-full max-w-[320px] flex-col gap-6 overflow-y-auto bg-white p-5 shadow-2xl animate-in slide-in-from-right duration-200">
        <div className="flex items-center justify-between border-b border-[#eff1ef] pb-4">
          <LabisoHeaderLogo
            onHomeClick={() => {
              onHomeClick?.();
              onClose();
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={HEADER_COPY.MOBILE_MENU_CLOSE_ARIA}
            className="flex size-10 cursor-pointer items-center justify-center rounded-[8px] text-[#1e2621] transition-colors hover:bg-[#eff1ef]"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <StorefrontSellLink
            onClick={onClose}
            className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[16px] font-medium text-white transition-colors hover:bg-[#4e6353]"
          >
            {HEADER_COPY.SELL_CTA}
          </StorefrontSellLink>
          {isAuthenticated ? (
            <Link
              href={LANDING_ROUTES.ACCOUNT}
              onClick={onClose}
              className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[16px] font-medium text-[#27312a] transition-colors hover:bg-[#e2e7e3]"
            >
              {HEADER_COPY.ACCOUNT_CTA}
            </Link>
          ) : (
            <>
              <Link
                href={LANDING_ROUTES.REGISTER}
                onClick={onClose}
                className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[16px] font-medium text-[#27312a] transition-colors hover:bg-[#e2e7e3]"
              >
                {HEADER_COPY.REGISTER_CTA}
              </Link>
              <Link
                href={LANDING_ROUTES.LOGIN}
                onClick={onClose}
                className="flex items-center justify-center rounded-[8px] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[16px] font-medium text-[#1e2621] transition-colors hover:bg-[#5e7563] hover:text-white"
              >
                {HEADER_COPY.LOGIN_CTA}
              </Link>
            </>
          )}
        </div>

        <div className="border-t border-[#eff1ef] pt-4">
          <p className="mb-3 font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-wider text-[#59645c] uppercase">
            {HEADER_COPY.CATEGORY_NAV_ARIA}
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = activeCategorySlug === category.slug;
              const linkHref = categoryLinks?.[category.slug];
              const mobileClasses = `cursor-pointer rounded-[6px] px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[14px] font-medium transition-colors ${
                isSelected
                  ? "bg-[#5e7563] text-white"
                  : "bg-[#f7f4ed] text-[#1e2621] hover:bg-[#eff1ef]"
              }`;

              if (linkHref) {
                return (
                  <Link
                    key={category.id}
                    href={linkHref}
                    onClick={onClose}
                    aria-current={isSelected ? "page" : undefined}
                    className={mobileClasses}
                  >
                    {category.label}
                  </Link>
                );
              }

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryClick(category.slug)}
                  aria-pressed={isSelected}
                  className={mobileClasses}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingHeader({
  draftQuery,
  wishlistCount,
  bagCount,
  isMobileMenuOpen,
  isWishlistActive = false,
  isCartActive = false,
  categories,
  activeCategorySlug,
  categoryLinks,
  onDraftQueryChange,
  onSubmitSearch,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onSelectCategory,
  onHomeClick,
}: LandingHeaderProps) {
  const { isAuthenticated, wishlistHref } = useStorefrontAccountLinks();

  return (
    <div className="w-full border-b border-[#eff1ef] bg-white">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-[14px] sm:px-6 lg:flex-nowrap lg:gap-5 xl:px-10 2xl:px-0">
        <div className="order-1">
          <LabisoHeaderLogo onHomeClick={onHomeClick} />
        </div>

        <HeaderSearchBar
          value={draftQuery}
          onChange={onDraftQueryChange}
          onSubmit={onSubmitSearch}
        />

        <div className="order-2 flex shrink-0 items-center gap-3 lg:order-3 lg:gap-[20px] xl:gap-[28px]">
          <div className="flex items-center gap-3 sm:gap-5 xl:gap-[30px]">
            <HeaderActionLink
              href={wishlistHref}
              label={HEADER_COPY.WISHLIST_ARIA}
              icon={Heart}
              count={wishlistCount}
              isActive={isWishlistActive}
            />
            <HeaderActionLink
              href={LANDING_ROUTES.CART}
              label={HEADER_COPY.BAG_ARIA}
              icon={ShoppingCart}
              count={bagCount}
              isActive={isCartActive}
            />
          </div>

          <div className="hidden items-center gap-[12px] lg:flex xl:gap-[20px]">
            <StorefrontSellLink className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#5e7563] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] whitespace-nowrap text-white transition-all duration-200 hover:bg-[#4e6353] hover:shadow-sm">
              {HEADER_COPY.SELL_CTA}
            </StorefrontSellLink>

            {isAuthenticated ? (
              <Link
                href={LANDING_ROUTES.ACCOUNT}
                className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] whitespace-nowrap text-[#27312a] transition-colors duration-200 hover:bg-[#e1e7e2]"
              >
                {HEADER_COPY.ACCOUNT_CTA}
              </Link>
            ) : (
              <>
                <Link
                  href={LANDING_ROUTES.REGISTER}
                  className="flex items-center justify-center rounded-[8px] border border-[#5e7563] bg-[#eff1ef] px-[20px] py-[10px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] whitespace-nowrap text-[#27312a] transition-colors duration-200 hover:bg-[#e1e7e2]"
                >
                  {HEADER_COPY.REGISTER_CTA}
                </Link>

                <Link
                  href={LANDING_ROUTES.LOGIN}
                  className="flex items-center justify-center rounded-[8px] px-[12px] py-[10px] font-[family-name:var(--font-manrope)] text-[16px] font-medium leading-[1.5] whitespace-nowrap text-[#1e2621] transition-all duration-200 hover:bg-[#5e7563] hover:px-[20px] hover:text-white"
                >
                  {HEADER_COPY.LOGIN_CTA}
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={HEADER_COPY.MOBILE_MENU_OPEN_ARIA}
            aria-expanded={isMobileMenuOpen}
            className="flex size-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#d7d7da] text-[#1e2621] transition-colors hover:bg-[#eff1ef] lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        categories={categories}
        activeCategorySlug={activeCategorySlug}
        categoryLinks={categoryLinks}
        onClose={onCloseMobileMenu}
        onSelectCategory={onSelectCategory}
        onHomeClick={onHomeClick}
        isAuthenticated={isAuthenticated}
      />
    </div>
  );
}
