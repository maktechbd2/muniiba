"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DASHBOARD_ROUTES, DASHBOARD_RULES } from "../constants";
import { usePromoForm } from "../hooks/usePromoForm";
import {
  PROMO_ASSETS,
  PROMO_COPY,
  PROMO_IDS,
  PROMO_RULES,
  PROMO_SIZES,
} from "../promo-constants";
import {
  INTER_CLASSES,
  PROMO_CHIP_CLASSES,
  PROMO_FORM_FIELD_CLASSES,
  PROMO_FORM_LABEL_CLASSES,
  PROMO_FORM_HEADING_CLASSES,
  PROMO_SAVE_BUTTON_CLASSES,
  PROMO_TYPE_ACTIVE_CLASSES,
  PROMO_TYPE_IDLE_CLASSES,
} from "../promo-styles";
import { ENTER_ANIMATION_CLASSES, FOCUS_RING_CLASSES } from "../styles";

export function PromoFormPage({ promoId }: { readonly promoId?: string }) {
  const state = usePromoForm(promoId);

  if (state.isMissing) {
    notFound();
  }

  return (
    <form
      noValidate
      onSubmit={state.submit}
      className={`${ENTER_ANIMATION_CLASSES} @container flex flex-col gap-4`}
    >
      <Link
        href={DASHBOARD_ROUTES.PROMO}
        className={`${INTER_CLASSES} ${FOCUS_RING_CLASSES} inline-flex cursor-pointer items-center gap-2 text-[14px] leading-5 font-medium text-[#5e7563]`}
      >
        <Image
          src={PROMO_ASSETS.BACK}
          alt=""
          width={PROMO_SIZES.BACK_PX}
          height={PROMO_SIZES.BACK_PX}
          unoptimized
        />
        {PROMO_COPY.BACK}
      </Link>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1
          id={PROMO_IDS.HEADING}
          tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
          className={PROMO_FORM_HEADING_CLASSES}
        >
          {state.heading}
        </h1>
        <button type="submit" className={PROMO_SAVE_BUTTON_CLASSES}>
          {PROMO_COPY.SAVE}
        </button>
      </div>
      <div className="flex flex-col gap-6">
        <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.CODE}>
          <span className={PROMO_FORM_LABEL_CLASSES}>{PROMO_COPY.CODE}</span>
          <input
            id={PROMO_IDS.CODE}
            value={state.draft.code}
            onChange={state.changeField("code")}
            className={PROMO_FORM_FIELD_CLASSES}
          />
        </label>
        <fieldset className="flex flex-col gap-2">
          <legend className={PROMO_FORM_LABEL_CLASSES}>
            {PROMO_COPY.DISCOUNT_TYPE}
          </legend>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              aria-pressed={state.draft.discountType === "percentage"}
              onClick={() => state.setDiscountType("percentage")}
              className={
                state.draft.discountType === "percentage"
                  ? PROMO_TYPE_ACTIVE_CLASSES
                  : PROMO_TYPE_IDLE_CLASSES
              }
            >
              {PROMO_COPY.PERCENTAGE_TYPE}
            </button>
            <button
              type="button"
              aria-pressed={state.draft.discountType === "fixed"}
              onClick={() => state.setDiscountType("fixed")}
              className={
                state.draft.discountType === "fixed"
                  ? PROMO_TYPE_ACTIVE_CLASSES
                  : PROMO_TYPE_IDLE_CLASSES
              }
            >
              {PROMO_COPY.FIXED_TYPE}
            </button>
          </div>
        </fieldset>
        <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.VALUE}>
          <span className={PROMO_FORM_LABEL_CLASSES}>
            {PROMO_COPY.DISCOUNT_VALUE}
          </span>
          <span className="relative block">
            <input
              id={PROMO_IDS.VALUE}
              inputMode="decimal"
              value={state.draft.discountValue}
              onChange={state.changeField("discountValue")}
              className={PROMO_FORM_FIELD_CLASSES}
            />
            <span className={`${INTER_CLASSES} pointer-events-none absolute top-1/2 left-10 -translate-y-1/2 text-[16px] text-[#161616]`}>
              {state.draft.discountType === "percentage" ? "%" : ""}
            </span>
          </span>
        </label>
        <div className="grid gap-6 lg:grid-cols-3">
          <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.MIN_ORDER}>
            <span className={PROMO_FORM_LABEL_CLASSES}>
              {PROMO_COPY.MIN_ORDER_AMOUNT}
            </span>
            <span className="relative block">
              <span className={`${INTER_CLASSES} pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[16px] text-[#1a1a1a]`}>
                $
              </span>
              <input
                id={PROMO_IDS.MIN_ORDER}
                inputMode="decimal"
                value={state.draft.minOrder}
                onChange={state.changeField("minOrder")}
                className={`${PROMO_FORM_FIELD_CLASSES} pl-8`}
              />
            </span>
          </label>
          <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.EXPIRY}>
            <span className={PROMO_FORM_LABEL_CLASSES}>
              {PROMO_COPY.EXPIRY_DATE}
            </span>
            <span className="relative block">
              <input
                id={PROMO_IDS.EXPIRY}
                type="date"
                value={state.draft.expiryDate}
                onChange={state.changeField("expiryDate")}
                className={`${PROMO_FORM_FIELD_CLASSES} pr-10`}
              />
              <Image
                src={PROMO_ASSETS.CALENDAR}
                alt=""
                width={PROMO_SIZES.CALENDAR_PX}
                height={PROMO_SIZES.CALENDAR_PX}
                unoptimized
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
              />
            </span>
          </label>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={PROMO_IDS.USAGE} className={PROMO_FORM_LABEL_CLASSES}>
                {PROMO_COPY.USAGE_LIMIT}
              </label>
              <label className={`${INTER_CLASSES} flex cursor-pointer items-center gap-2 text-[14px] leading-5 font-medium text-[#4a5565]`}>
                <input
                  type="checkbox"
                  checked={state.draft.isUnlimited}
                  onChange={state.changeField("isUnlimited")}
                  className="size-[13px] cursor-pointer rounded-[2px] border border-[#939393]"
                />
                {PROMO_COPY.UNLIMITED}
              </label>
            </div>
            <input
              id={PROMO_IDS.USAGE}
              inputMode="numeric"
              disabled={state.draft.isUnlimited}
              value={state.draft.usageLimit}
              onChange={state.changeField("usageLimit")}
              className={`${PROMO_FORM_FIELD_CLASSES} disabled:cursor-not-allowed disabled:bg-[#f7f7f4]`}
            />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.CATEGORY}>
            <span className={PROMO_FORM_LABEL_CLASSES}>
              {PROMO_COPY.APPLICABLE_CATEGORY}
            </span>
            <span className="relative block">
              <select
                id={PROMO_IDS.CATEGORY}
                value={state.draft.applicableCategory}
                onChange={state.changeField("applicableCategory")}
                className={`${PROMO_FORM_FIELD_CLASSES} h-[41px] appearance-none pr-10 text-[14px] font-medium text-[#1c1d1d]`}
              >
                {PROMO_RULES.CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Image
                src={PROMO_ASSETS.SELECT_CHEVRON}
                alt=""
                width={PROMO_SIZES.SELECT_CHEVRON_PX}
                height={PROMO_SIZES.SELECT_CHEVRON_PX}
                unoptimized
                className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
              />
            </span>
          </label>
          <label className="flex flex-col gap-2" htmlFor={PROMO_IDS.LISTING}>
            <span className={PROMO_FORM_LABEL_CLASSES}>
              {PROMO_COPY.SELECT_LISTING}
            </span>
            <span className="relative block">
              <select
                id={PROMO_IDS.LISTING}
                defaultValue=""
                onChange={state.addListing}
                className={`${PROMO_FORM_FIELD_CLASSES} h-[41px] appearance-none pr-10 text-[14px] font-medium text-[#1c1d1d]`}
              >
                <option value="">{PROMO_COPY.SELECT_LISTING}</option>
                {PROMO_RULES.LISTING_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Image
                src={PROMO_ASSETS.SELECT_CHEVRON}
                alt=""
                width={PROMO_SIZES.SELECT_CHEVRON_PX}
                height={PROMO_SIZES.SELECT_CHEVRON_PX}
                unoptimized
                className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
              />
            </span>
          </label>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {state.draft.listings.map((listing) => (
            <span key={listing} className={PROMO_CHIP_CLASSES}>
              {listing}
              <button
                type="button"
                aria-label={`${PROMO_COPY.REMOVE_LISTING} ${listing}`}
                onClick={() => state.removeListing(listing)}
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
        {state.error ? (
          <p role="alert" className={`${INTER_CLASSES} text-[14px] text-[#a54337]`}>
            {state.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
