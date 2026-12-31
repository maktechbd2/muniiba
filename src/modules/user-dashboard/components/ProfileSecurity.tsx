"use client";

import type { ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import {
  PROFILE_ASSETS,
  PROFILE_COPY,
  PROFILE_IDS,
  PROFILE_SIZES,
} from "../profile-constants";
import {
  PROFILE_BUTTON_CLASSES,
  PROFILE_CARD_CLASSES,
  PROFILE_ERROR_CLASSES,
  PROFILE_LABEL_CLASSES,
  PROFILE_PASSWORD_CLASSES,
  PROFILE_SUBTITLE_CLASSES,
  PROFILE_TITLE_CLASSES,
} from "../profile-styles";

interface ProfileSecurityProps {
  readonly currentPassword: string;
  readonly nextPassword: string;
  readonly confirmPassword: string;
  readonly error: string | null;
  readonly onCurrentChange: (value: string) => void;
  readonly onNextChange: (value: string) => void;
  readonly onConfirmChange: (value: string) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function PasswordField({
  id,
  label,
  value,
  placeholder,
  autoComplete,
  onChange,
}: {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly placeholder: string;
  readonly autoComplete: string;
  readonly onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className={PROFILE_LABEL_CLASSES}>{label}</span>
      <input
        id={id}
        name={id}
        type="password"
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value)
        }
        className={PROFILE_PASSWORD_CLASSES}
      />
    </label>
  );
}

export function ProfileSecurity({
  currentPassword,
  nextPassword,
  confirmPassword,
  error,
  onCurrentChange,
  onNextChange,
  onConfirmChange,
  onSubmit,
}: ProfileSecurityProps) {
  return (
    <form
      className={`${PROFILE_CARD_CLASSES} flex flex-col`}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id={PROFILE_IDS.SECURITY} className={PROFILE_TITLE_CLASSES}>
            {PROFILE_COPY.SECURITY_TITLE}
          </h2>
          <p className={PROFILE_SUBTITLE_CLASSES}>
            {PROFILE_COPY.SECURITY_SUBTITLE}
          </p>
        </div>
        <Image
          src={PROFILE_ASSETS.SHIELD}
          alt=""
          width={PROFILE_SIZES.SHIELD_PX}
          height={PROFILE_SIZES.SHIELD_PX}
          unoptimized
          className="mt-0.5 size-6 shrink-0"
        />
      </div>
      <div className="flex flex-col gap-3.5 pt-10 pb-[22px]">
        <PasswordField
          id="profile-current-password"
          label={PROFILE_COPY.CURRENT_PASSWORD}
          value={currentPassword}
          placeholder={PROFILE_COPY.CURRENT_PLACEHOLDER}
          autoComplete="current-password"
          onChange={onCurrentChange}
        />
        <PasswordField
          id="profile-new-password"
          label={PROFILE_COPY.NEW_PASSWORD}
          value={nextPassword}
          placeholder={PROFILE_COPY.NEW_PLACEHOLDER}
          autoComplete="new-password"
          onChange={onNextChange}
        />
        <PasswordField
          id="profile-confirm-password"
          label={PROFILE_COPY.CONFIRM_PASSWORD}
          value={confirmPassword}
          placeholder={PROFILE_COPY.CONFIRM_PLACEHOLDER}
          autoComplete="new-password"
          onChange={onConfirmChange}
        />
      </div>
      {error ? (
        <p role="alert" className={`${PROFILE_ERROR_CLASSES} mb-3`}>
          {error}
        </p>
      ) : null}
      <button type="submit" className={`${PROFILE_BUTTON_CLASSES} self-start`}>
        {PROFILE_COPY.CHANGE_PASSWORD}
      </button>
    </form>
  );
}
