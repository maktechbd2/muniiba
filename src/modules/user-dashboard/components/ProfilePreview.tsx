"use client";

import Image from "next/image";
import {
  PROFILE_ASSETS,
  PROFILE_COPY,
  PROFILE_IDS,
  PROFILE_SIZES,
} from "../profile-constants";
import type { ProfilePreviewValues } from "../profile-data";
import {
  PROFILE_FOLLOW_CLASSES,
  PROFILE_PREVIEW_CLASSES,
} from "../profile-styles";
import { INTER_CLASSES } from "../styles";
import { ProfileAvatar } from "./ProfileAvatar";

interface ProfilePreviewProps {
  readonly preview: ProfilePreviewValues;
  readonly onFollow: () => void;
}

function PreviewStat({
  value,
  label,
}: {
  readonly value: string;
  readonly label: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <p
        className={`${INTER_CLASSES} text-center text-[18px] leading-[21.6px] font-semibold text-[#171917]`}
      >
        {value}
      </p>
      <p
        className={`${INTER_CLASSES} text-center text-[10px] leading-[10px] font-medium tracking-[0.8px] text-[#7b7d78] uppercase`}
      >
        {label}
      </p>
    </div>
  );
}

export function ProfilePreview({ preview, onFollow }: ProfilePreviewProps) {
  return (
    <article className={PROFILE_PREVIEW_CLASSES}>
      <div className="flex w-full flex-col items-center gap-3">
        <p
          className={`${INTER_CLASSES} text-[11px] leading-[11px] font-medium tracking-[1.54px] text-[#6f726c] uppercase`}
        >
          {PROFILE_COPY.PREVIEW_LABEL}
        </p>
        <ProfileAvatar initials={preview.initials} />
      </div>
      <h2
        id={PROFILE_IDS.PREVIEW}
        className={`${INTER_CLASSES} w-full text-center text-[22px] leading-[27.5px] font-semibold tracking-[-0.44px] text-[#171917]`}
      >
        {preview.name}
      </h2>
      <p
        className={`${INTER_CLASSES} rounded-full bg-[#eeeeea] px-3 py-1.5 text-[11px] leading-[11px] font-medium tracking-[0.66px] text-[#5c5f5a] uppercase`}
      >
        {PROFILE_COPY.VERIFIED}
      </p>
      <p
        className={`${INTER_CLASSES} max-w-[270px] pt-1 text-center text-[13.5px] leading-[20.922px] text-[#565854]`}
      >
        {preview.bio}
      </p>
      <p
        className={`${INTER_CLASSES} flex items-center justify-center gap-1.5 text-[13px] leading-[16.9px] text-[#6d706b]`}
      >
        <Image
          src={PROFILE_ASSETS.PIN}
          alt=""
          width={PROFILE_SIZES.PIN_PX}
          height={PROFILE_SIZES.PIN_PX}
          unoptimized
          className="size-3.5 shrink-0"
        />
        {preview.location}
      </p>
      <div className="flex w-full border-y border-[#e6e6e1] pt-[22px] pb-[17px]">
        <PreviewStat value={preview.rating} label={PROFILE_COPY.RATING} />
        <PreviewStat value={preview.followers} label={PROFILE_COPY.FOLLOWERS} />
        <PreviewStat value={preview.listings} label={PROFILE_COPY.LISTINGS} />
      </div>
      <button
        type="button"
        aria-pressed={preview.isFollowing}
        onClick={onFollow}
        className={PROFILE_FOLLOW_CLASSES}
      >
        {preview.isFollowing ? PROFILE_COPY.FOLLOWING : PROFILE_COPY.FOLLOW}
      </button>
    </article>
  );
}
