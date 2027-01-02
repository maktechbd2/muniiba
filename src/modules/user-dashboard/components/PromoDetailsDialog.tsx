"use client";

import Image from "next/image";
import { Dialog } from "radix-ui";
import {
  PROMO_ASSETS,
  PROMO_COPY,
  PROMO_DETAILS_TYPE_LABELS,
  PROMO_IDS,
  PROMO_SIZES,
  PROMO_STATUS_LABELS,
} from "../promo-constants";
import type { PromoCodeRecord, PromoStatus } from "../promo-data";
import {
  POPPINS_CLASSES,
  PROMO_CHIP_CLASSES,
  PROMO_DETAILS_ACTIVE_LABEL_CLASSES,
  PROMO_DETAILS_CHIPS_CLASSES,
  PROMO_DETAILS_LISTING_CLASSES,
  PROMO_DETAILS_NAME_CLASSES,
  PROMO_DETAILS_ROW_CLASSES,
  PROMO_DETAILS_ROWS_CLASSES,
  PROMO_DETAILS_STATUS_BUTTON_CLASSES,
  PROMO_DETAILS_STATUS_CLASSES,
  PROMO_DETAILS_STATUS_WIDTH_CLASSES,
  PROMO_DETAILS_VALUE_CLASSES,
  PROMO_DETAILS_VALUE_MUTED_CLASSES,
  PROMO_DIALOG_CLASSES,
  PROMO_DIALOG_SCROLL_CLASSES,
  PROMO_OVERLAY_CLASSES,
} from "../promo-styles";
import {
  formatPromoDetailsExpiry,
  formatPromoDiscountValue,
  formatPromoMinOrder,
  formatPromoUsageLimit,
} from "../promo-utils";
import { useReturnFocus } from "../hooks/useReturnFocus";
import { FOCUS_RING_CLASSES } from "../styles";

interface PromoDetailsDialogProps {
  readonly promo: PromoCodeRecord | null;
  readonly onStatusChange: (status: PromoStatus) => void;
  readonly onRemoveListing: (listing: string, index: number) => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

function DetailRow({
  label,
  value,
  isEmphasized = false,
}: {
  readonly label: string;
  readonly value: string;
  readonly isEmphasized?: boolean;
}) {
  return (
    <p className={PROMO_DETAILS_ROW_CLASSES}>
      <span className="shrink-0">{label}</span>
      <span
        className={
          isEmphasized
            ? PROMO_DETAILS_VALUE_CLASSES
            : PROMO_DETAILS_VALUE_MUTED_CLASSES
        }
      >
        {value}
      </span>
    </p>
  );
}

function StatusButton({
  label,
  isActive,
  isWide = false,
  widthClass,
  onClick,
}: {
  readonly label: string;
  readonly isActive: boolean;
  readonly isWide?: boolean;
  readonly widthClass: string;
  readonly onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`${PROMO_DETAILS_STATUS_BUTTON_CLASSES} ${widthClass} ${
        isActive
          ? "border-[#9a9999] font-medium text-[#727272]"
          : "border-[#969696] text-[#4b4949]"
      }`}
    >
      <span className={isWide ? PROMO_DETAILS_ACTIVE_LABEL_CLASSES : undefined}>
        {label}
      </span>
    </button>
  );
}

export function PromoDetailsDialog({
  promo,
  onStatusChange,
  onRemoveListing,
  onOpenChange,
}: PromoDetailsDialogProps) {
  const returnFocus = useReturnFocus(PROMO_IDS.HEADING);
  const isOpen = promo !== null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={PROMO_OVERLAY_CLASSES} />
      {promo ? (
        <Dialog.Content {...returnFocus} className={PROMO_DIALOG_CLASSES}>
          <div className={PROMO_DIALOG_SCROLL_CLASSES}>
            <div className="flex items-center justify-between gap-3">
              <Dialog.Title
                className={`${POPPINS_CLASSES} text-[20px] leading-[normal] font-semibold text-[#050609]`}
              >
                {PROMO_COPY.DETAILS_TITLE}
              </Dialog.Title>
              <Dialog.Close
                aria-label={PROMO_COPY.CLOSE}
                className={`${FOCUS_RING_CLASSES} inline-flex h-8 w-[33px] cursor-pointer items-center justify-center rounded-[4px] bg-[#f5f5f5]`}
              >
                <Image
                  src={PROMO_ASSETS.CLOSE}
                  alt=""
                  width={PROMO_SIZES.CLOSE_PX}
                  height={PROMO_SIZES.CLOSE_PX}
                  unoptimized
                />
              </Dialog.Close>
            </div>
            <div className={PROMO_DETAILS_NAME_CLASSES}>
              <div className="flex items-center gap-2">
                <Image
                  src={PROMO_ASSETS.TAG}
                  alt=""
                  width={PROMO_SIZES.TAG_PX}
                  height={PROMO_SIZES.TAG_PX}
                  unoptimized
                />
                <p
                  className={`${POPPINS_CLASSES} text-[14px] leading-[normal] text-[#252628]`}
                >
                  {PROMO_COPY.DETAILS_NAME}
                </p>
              </div>
              <p
                className={`${POPPINS_CLASSES} text-[18px] leading-[normal] font-semibold text-[#050609]`}
              >
                {promo.code}
              </p>
            </div>
            <div className={PROMO_DETAILS_ROWS_CLASSES}>
              <DetailRow
                label={PROMO_COPY.DETAILS_TYPE}
                value={PROMO_DETAILS_TYPE_LABELS[promo.discountType]}
                isEmphasized
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_VALUE}
                value={formatPromoDiscountValue(promo)}
                isEmphasized
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_MIN_ORDER}
                value={formatPromoMinOrder(promo)}
                isEmphasized
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_EXPIRY}
                value={formatPromoDetailsExpiry(promo.expiryDate)}
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_USAGE}
                value={formatPromoUsageLimit(promo)}
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_USER}
                value={promo.applicableUser}
              />
              <DetailRow
                label={PROMO_COPY.DETAILS_CATEGORY}
                value={promo.applicableCategory}
              />
            </div>
            <p className={PROMO_DETAILS_LISTING_CLASSES}>
              {PROMO_COPY.DETAILS_LISTING}
            </p>
            <div className={PROMO_DETAILS_CHIPS_CLASSES}>
              {promo.listings.map((listing, index) => (
                <span key={`${listing}-${index}`} className={PROMO_CHIP_CLASSES}>
                  {listing}
                  <button
                    type="button"
                    aria-label={`${PROMO_COPY.REMOVE_LISTING} ${listing}`}
                    onClick={() => onRemoveListing(listing, index)}
                    className={`${FOCUS_RING_CLASSES} cursor-pointer`}
                  >
                    <Image
                      src={PROMO_ASSETS.CHIP_CLOSE}
                      alt=""
                      width={PROMO_SIZES.CHIP_CLOSE_PX}
                      height={PROMO_SIZES.CHIP_CLOSE_PX}
                      unoptimized
                    />
                  </button>
                </span>
              ))}
            </div>
            <div className={PROMO_DETAILS_STATUS_CLASSES}>
              <p
                className={`${POPPINS_CLASSES} text-[18px] leading-[normal] font-semibold text-[#050609]`}
              >
                {PROMO_COPY.UPDATE_STATUS}
              </p>
              <div className="flex flex-wrap gap-2">
                <StatusButton
                  label={PROMO_STATUS_LABELS.active}
                  isActive={promo.status === "active"}
                  isWide
                  widthClass={PROMO_DETAILS_STATUS_WIDTH_CLASSES.active}
                  onClick={() => onStatusChange("active")}
                />
                <StatusButton
                  label={PROMO_STATUS_LABELS.disabled}
                  isActive={promo.status === "disabled"}
                  widthClass={PROMO_DETAILS_STATUS_WIDTH_CLASSES.disabled}
                  onClick={() => onStatusChange("disabled")}
                />
                <StatusButton
                  label={PROMO_COPY.EXPIRY_STATUS}
                  isActive={promo.status === "expired"}
                  widthClass={PROMO_DETAILS_STATUS_WIDTH_CLASSES.expired}
                  onClick={() => onStatusChange("expired")}
                />
              </div>
            </div>
            <Dialog.Description className="sr-only">
              {`${promo.code} ${PROMO_STATUS_LABELS[promo.status]}`}
            </Dialog.Description>
          </div>
        </Dialog.Content>
      ) : null}
    </Dialog.Root>
  );
}
