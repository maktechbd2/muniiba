"use client";

import Image from "next/image";
import { ArrowUpFromLine, Check, X } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_COPY, ADD_LISTING_RULES } from "../add-listing-constants";
import { PHOTO_TIPS } from "../add-listing-data";
import {
  buildCoverPhotoLabel,
  buildDescribedBy,
  buildDraftHintId,
  buildPhotoAlt,
  buildRemovePhotoLabel,
  isCoverPhoto,
} from "../add-listing-utils";
import { DASHBOARD_ICON, DASHBOARD_RULES } from "../constants";
import { useListingPhotos } from "../hooks/useListingPhotos";
import {
  DROPZONE_CLASSES,
  ENTER_ANIMATION_CLASSES,
  PHOTO_COVER_BUTTON_CLASSES,
  PHOTO_REMOVE_BUTTON_CLASSES,
  WIZARD_ASIDE_CLASSES,
  WIZARD_ASIDE_TITLE_CLASSES,
  WIZARD_HINT_CLASSES,
} from "../styles";
import type { ListingPhoto } from "../types";
import { DraftError, type DraftStepProps } from "./DraftField";

type PhotosState = ReturnType<typeof useListingPhotos>["state"];

function PhotoDropzone({
  state,
  hasError,
}: {
  readonly state: PhotosState;
  readonly hasError: boolean;
}) {
  return (
    <label
      {...state.dropProps}
      className={cn(
        DROPZONE_CLASSES,
        state.hasPhotos
          ? "min-h-[140px] py-5"
          : "min-h-[220px] sm:min-h-[280px] @min-[720px]:min-h-[358px]"
      )}
    >
      <input
        type="file"
        multiple
        accept={ADD_LISTING_RULES.PHOTO_ACCEPT}
        aria-label={ADD_LISTING_COPY.ADD_PHOTO}
        aria-invalid={hasError}
        aria-describedby={buildDescribedBy("photos", hasError, true)}
        onChange={state.handleFileInput}
        className="sr-only"
      />
      <ArrowUpFromLine
        aria-hidden
        strokeWidth={DASHBOARD_ICON.THIN_STROKE_WIDTH}
        className="size-6 text-[#5e7563] sm:size-7"
      />
      <span className="text-[13px] leading-[18px] font-bold text-[#566c5b] sm:text-[12px]">
        {ADD_LISTING_COPY.ADD_PHOTO}
      </span>
      <span id={buildDraftHintId("photos")} className={WIZARD_HINT_CLASSES}>
        {ADD_LISTING_COPY.PHOTO_HINT}
      </span>
    </label>
  );
}

interface PhotoPreviewProps {
  readonly photo: ListingPhoto;
  readonly index: number;
  readonly onRemove: (photo: ListingPhoto) => void;
  readonly onMakeCover: (photo: ListingPhoto) => void;
}

function CoverControl({
  photo,
  index,
  onMakeCover,
}: Omit<PhotoPreviewProps, "onRemove">) {
  if (isCoverPhoto(index)) {
    return (
      <span className="absolute bottom-2 left-2 rounded-[6px] bg-[#2f3d33] px-2 py-1 text-[11px] leading-[16px] font-bold text-white">
        {ADD_LISTING_COPY.COVER}
      </span>
    );
  }
  return (
    <button
      type="button"
      aria-label={buildCoverPhotoLabel(index)}
      onClick={() => onMakeCover(photo)}
      className={PHOTO_COVER_BUTTON_CLASSES}
    >
      {ADD_LISTING_COPY.MAKE_COVER}
    </button>
  );
}

function PhotoPreview({ onRemove, ...props }: PhotoPreviewProps) {
  const { photo, index } = props;

  return (
    <li
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "relative aspect-square overflow-hidden rounded-[10px] border border-[#e2e5df] bg-[#f7f8f5]"
      )}
    >
      <Image
        src={photo.url}
        alt={buildPhotoAlt(index)}
        fill
        unoptimized
        sizes={ADD_LISTING_RULES.PHOTO_SIZES}
        className="object-cover"
      />
      <button
        type="button"
        aria-label={buildRemovePhotoLabel(index)}
        onClick={() => onRemove(photo)}
        className={PHOTO_REMOVE_BUTTON_CLASSES}
      >
        <X
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-3.5 sm:size-4"
        />
      </button>
      <CoverControl {...props} />
    </li>
  );
}

function PhotoTips() {
  return (
    <aside className={cn(WIZARD_ASIDE_CLASSES, "gap-1 self-start w-full")}>
      <h3 className={WIZARD_ASIDE_TITLE_CLASSES}>
        {ADD_LISTING_COPY.TIPS_TITLE}
      </h3>
      <ul className="flex flex-col gap-3 pt-3">
        {PHOTO_TIPS.map((tip) => (
          <li
            key={tip}
            className="flex items-center gap-[7px] text-[14px] leading-[normal]"
          >
            <Check
              aria-hidden
              strokeWidth={DASHBOARD_ICON.THIN_STROKE_WIDTH}
              className="size-3.5 shrink-0 sm:size-[15px]"
            />
            {tip}
          </li>
        ))}
      </ul>
      <p className="mt-3.5 border-t border-[#ded7c9] pt-[13px] text-[14px] leading-[normal] sm:text-[16px]">
        {ADD_LISTING_COPY.TIPS_NOTE}
      </p>
    </aside>
  );
}

export function PhotosStep({ form }: DraftStepProps) {
  const { photos } = form.draft;
  const { state, containerRef } = useListingPhotos(photos, form.setPhotos);

  return (
    <div className="grid gap-5 @min-[720px]:grid-cols-[minmax(0,1fr)_300px] @min-[1100px]:grid-cols-[minmax(0,1fr)_390px]">
      <div
        ref={containerRef}
        role="group"
        aria-label={ADD_LISTING_COPY.PHOTO_LIST_LABEL}
        tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
        className="flex min-w-0 flex-col gap-3 outline-none"
      >
        {state.hasPhotos && (
          <ul className="grid grid-cols-2 gap-3 @min-[480px]:grid-cols-3 @min-[1100px]:grid-cols-4">
            {photos.map((photo, index) => (
              <PhotoPreview
                key={photo.id}
                photo={photo}
                index={index}
                onRemove={state.removePhoto}
                onMakeCover={state.makeCover}
              />
            ))}
          </ul>
        )}
        {state.canAdd && (
          <PhotoDropzone state={state} hasError={Boolean(form.errors.photos)} />
        )}
        <DraftError form={form} field="photos" />
      </div>
      <PhotoTips />
    </div>
  );
}
