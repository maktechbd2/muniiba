"use client";

import Link from "next/link";
import { Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { ABAYA_DETAILS_COPY, ABAYA_DETAILS_ROUTES } from "../constants";
import type { AbayaColorOption, AbayaSizeOption } from "../types";

export interface AbayaPurchaseControlsProps {
  readonly colors: readonly AbayaColorOption[];
  readonly selectedColor: AbayaColorOption;
  readonly sizes: readonly AbayaSizeOption[];
  readonly selectedSize: AbayaSizeOption;
  readonly formattedQuantity: string;
  readonly canDecrement: boolean;
  readonly canIncrement: boolean;
  readonly isLiked: boolean;
  readonly onSelectColor: (colorId: string) => void;
  readonly onSelectSize: (sizeCode: string) => void;
  readonly onDecrementQuantity: () => void;
  readonly onIncrementQuantity: () => void;
  readonly onAddToBag: () => void;
  readonly onToggleLike: () => void;
  readonly onOpenMessageModal: () => void;
}

interface ColorSwatchGroupProps {
  readonly colors: readonly AbayaColorOption[];
  readonly selectedColor: AbayaColorOption;
  readonly onSelectColor: (colorId: string) => void;
}

function ColorSwatchGroup({
  colors,
  selectedColor,
  onSelectColor,
}: ColorSwatchGroupProps) {
  return (
    <div className="flex w-full flex-col gap-[12px] pt-[4px]">
      <p className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold leading-[16px] tracking-[0.6px] text-[#434844] uppercase">
        <span>{ABAYA_DETAILS_COPY.COLOR_PREFIX} </span>
        <span className="font-bold text-[#0a1b13] normal-case tracking-normal">
          {selectedColor.name}
        </span>
      </p>

      <div className="flex flex-wrap items-center gap-[12px]">
        {colors.map((color) => {
          const isSelected = color.id === selectedColor.id;
          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelectColor(color.id)}
              aria-pressed={isSelected}
              aria-label={`${ABAYA_DETAILS_COPY.SELECT_COLOR_ARIA_PREFIX} ${color.name}`}
              className={`relative flex size-[36px] cursor-pointer items-center justify-center rounded-[12px] border-2 p-[4px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] ${
                isSelected
                  ? "border-[#0a1b13]"
                  : "border-transparent hover:border-[#bfc3c0]"
              }`}
            >
              <span
                className="block size-full rounded-[8px] shadow-[inset_0px_2px_4px_0px_#0000000d]"
                style={{ backgroundColor: color.hex }}
              />
              {isSelected && (
                <Check
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="pointer-events-none absolute size-[12px] text-white sm:size-[14px]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface SizeSelectorGroupProps {
  readonly sizes: readonly AbayaSizeOption[];
  readonly selectedSize: AbayaSizeOption;
  readonly onSelectSize: (sizeCode: string) => void;
}

function SizeSelectorGroup({
  sizes,
  selectedSize,
  onSelectSize,
}: SizeSelectorGroupProps) {
  return (
    <div className="flex w-full flex-col gap-[12px]">
      <p className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold leading-[16px] tracking-[0.6px] text-[#434844] uppercase">
        <span>{ABAYA_DETAILS_COPY.SIZE_PREFIX} </span>
        <span className="font-bold text-[#0a1b13] normal-case tracking-normal">
          {selectedSize.code} ({selectedSize.lengthLabel})
        </span>
      </p>

      <div className="flex flex-wrap items-center gap-[8px]">
        {sizes.map((size) => {
          const isSelected = size.code === selectedSize.code;
          if (!size.isAvailable) {
            return (
              <button
                key={size.code}
                type="button"
                disabled
                aria-disabled="true"
                className="flex h-[40px] min-w-[54px] cursor-not-allowed items-center justify-center rounded-[4px] border border-[#fbfaf7] bg-[#fefdfc] px-4 font-[family-name:var(--font-manrope)] text-[12px] font-normal leading-[16px] text-[#c3c8c2] line-through opacity-60 sm:w-[69px]"
              >
                {size.code}
              </button>
            );
          }

          return (
            <button
              key={size.code}
              type="button"
              onClick={() => onSelectSize(size.code)}
              aria-pressed={isSelected}
              className={`flex h-[40px] min-w-[54px] cursor-pointer items-center justify-center rounded-[4px] px-4 font-[family-name:var(--font-manrope)] text-[12px] leading-[16px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:w-[69px] ${
                isSelected
                  ? "border-2 border-[#0a1b13] bg-[#0a1b13] font-semibold text-white shadow-[0px_1px_1px_#0000000d]"
                  : "border border-[#eae7e7] bg-[#fefdfc] font-normal text-[#1c1b1b] hover:border-[#5e7563] hover:bg-[#f7f4ed]"
              }`}
            >
              {size.code}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface QuantityStepperProps {
  readonly formattedQuantity: string;
  readonly canDecrement: boolean;
  readonly canIncrement: boolean;
  readonly onDecrement: () => void;
  readonly onIncrement: () => void;
}

function QuantityStepper({
  formattedQuantity,
  canDecrement,
  canIncrement,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  return (
    <div className="flex h-[56px] w-[164px] items-center justify-between rounded-[3px] border-2 border-[#e4e7e9] bg-white px-[16px]">
      <button
        type="button"
        onClick={onDecrement}
        disabled={!canDecrement}
        aria-label={ABAYA_DETAILS_COPY.DECREASE_QTY_ARIA}
        className="flex size-7 cursor-pointer items-center justify-center rounded text-[#191c1f] transition-colors hover:bg-[#eff1ef] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus aria-hidden="true" strokeWidth={1.75} className="size-4" />
      </button>

      <span
        aria-live="polite"
        className="font-[family-name:var(--font-inter)] text-[16px] font-normal leading-[24px] text-[#475156] select-none"
      >
        {formattedQuantity}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={!canIncrement}
        aria-label={ABAYA_DETAILS_COPY.INCREASE_QTY_ARIA}
        className="flex size-7 cursor-pointer items-center justify-center rounded text-[#191c1f] transition-colors hover:bg-[#eff1ef] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
      </button>
    </div>
  );
}

export function AbayaPurchaseControls({
  colors,
  selectedColor,
  sizes,
  selectedSize,
  formattedQuantity,
  canDecrement,
  canIncrement,
  isLiked,
  onSelectColor,
  onSelectSize,
  onDecrementQuantity,
  onIncrementQuantity,
  onAddToBag,
  onToggleLike,
  onOpenMessageModal,
}: AbayaPurchaseControlsProps) {
  return (
    <div className="flex w-full flex-col gap-[22px] sm:gap-[25px]">
      <ColorSwatchGroup
        colors={colors}
        selectedColor={selectedColor}
        onSelectColor={onSelectColor}
      />

      <SizeSelectorGroup
        sizes={sizes}
        selectedSize={selectedSize}
        onSelectSize={onSelectSize}
      />

      <div className="flex w-full flex-col gap-[16px]">
        <QuantityStepper
          formattedQuantity={formattedQuantity}
          canDecrement={canDecrement}
          canIncrement={canIncrement}
          onDecrement={onDecrementQuantity}
          onIncrement={onIncrementQuantity}
        />

        <div className="grid grid-cols-1 gap-[12px] min-[425px]:grid-cols-3 sm:gap-[16px]">
          <Link
            href={ABAYA_DETAILS_ROUTES.CHECKOUT}
            className="flex h-[46px] cursor-pointer items-center justify-center rounded-[8px] bg-[#5e7563] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#4e6353] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px]"
          >
            {ABAYA_DETAILS_COPY.BUY_NOW_CTA}
          </Link>

          <button
            type="button"
            onClick={onAddToBag}
            className="flex h-[46px] cursor-pointer items-center justify-center gap-[10px] rounded-[8px] bg-[#ddd9cf] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] whitespace-nowrap text-[#1e2621] transition-colors duration-200 hover:bg-[#cfc9bc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px]"
          >
            <ShoppingBag
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[18px] shrink-0 sm:size-[20px]"
            />
            <span>{ABAYA_DETAILS_COPY.ADD_TO_BAG_CTA}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLike}
            aria-pressed={isLiked}
            className={`flex h-[46px] cursor-pointer items-center justify-center gap-[10px] rounded-[8px] border border-[#27312a] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px] ${
              isLiked
                ? "bg-[#27312a] text-white"
                : "bg-[#eff1ef] text-[#1e2621] hover:bg-[#e1e7e2]"
            }`}
          >
            <Heart
              aria-hidden="true"
              strokeWidth={1.75}
              className={`size-[18px] shrink-0 sm:size-[20px] ${
                isLiked ? "fill-white text-white" : "text-[#1e2621]"
              }`}
            />
            <span>
              {isLiked
                ? ABAYA_DETAILS_COPY.LIKED_CTA
                : ABAYA_DETAILS_COPY.LIKE_CTA}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenMessageModal}
          className="flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#344036] px-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-white transition-colors duration-200 hover:bg-[#27312a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563] sm:text-[16px]"
        >
          {ABAYA_DETAILS_COPY.MESSAGE_SELLER_CTA}
        </button>
      </div>
    </div>
  );
}
