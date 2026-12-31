"use client";

import type { ChangeEvent, FormEvent } from "react";
import { PROFILE_COPY, PROFILE_IDS } from "../profile-constants";
import { DEMO_REGISTERED_ON, type ProfileFormValues } from "../profile-data";
import {
  PROFILE_BIO_CLASSES,
  PROFILE_BUTTON_CLASSES,
  PROFILE_CARD_CLASSES,
  PROFILE_DISABLED_INPUT_CLASSES,
  PROFILE_ERROR_CLASSES,
  PROFILE_INPUT_CLASSES,
  PROFILE_LABEL_CLASSES,
  PROFILE_SUBTITLE_CLASSES,
  PROFILE_TITLE_CLASSES,
} from "../profile-styles";
import { ProfileAvatar } from "./ProfileAvatar";

interface ProfileFormProps {
  readonly draft: ProfileFormValues;
  readonly initials: string;
  readonly error: string | null;
  readonly onFieldChange: (
    field: keyof ProfileFormValues
  ) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function ProfileTextField({
  id,
  label,
  value,
  autoComplete,
  type = "text",
  disabled = false,
  placeholder,
  onChange,
}: {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly autoComplete?: string;
  readonly type?: "text" | "email" | "tel";
  readonly disabled?: boolean;
  readonly placeholder?: string;
  readonly onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5" htmlFor={id}>
      <span className={PROFILE_LABEL_CLASSES}>{label}</span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        disabled={disabled}
        readOnly={disabled}
        placeholder={placeholder}
        onChange={onChange}
        className={
          disabled ? PROFILE_DISABLED_INPUT_CLASSES : PROFILE_INPUT_CLASSES
        }
      />
    </label>
  );
}

export function ProfileForm({
  draft,
  initials,
  error,
  onFieldChange,
  onSubmit,
}: ProfileFormProps) {
  return (
    <form
      className={`${PROFILE_CARD_CLASSES} flex flex-col gap-10`}
      onSubmit={onSubmit}
      noValidate
    >
      <div>
        <h2 id={PROFILE_IDS.PERSONAL} className={PROFILE_TITLE_CLASSES}>
          {PROFILE_COPY.PERSONAL_TITLE}
        </h2>
        <p className={PROFILE_SUBTITLE_CLASSES}>
          {PROFILE_COPY.PERSONAL_SUBTITLE}
        </p>
      </div>
      <ProfileAvatar initials={initials} />
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <ProfileTextField
              id="profile-full-name"
              label={PROFILE_COPY.FULL_NAME}
              value={draft.fullName}
              autoComplete="name"
              onChange={onFieldChange("fullName")}
            />
            <ProfileTextField
              id="profile-email"
              label={PROFILE_COPY.EMAIL}
              value={draft.email}
              type="email"
              autoComplete="email"
              onChange={onFieldChange("email")}
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <ProfileTextField
              id="profile-phone"
              label={PROFILE_COPY.PHONE}
              value={draft.phone}
              type="tel"
              autoComplete="tel"
              onChange={onFieldChange("phone")}
            />
            <ProfileTextField
              id="profile-registered"
              label={PROFILE_COPY.REGISTERED}
              value={DEMO_REGISTERED_ON}
              disabled
            />
          </div>
          <ProfileTextField
            id="profile-location"
            label={PROFILE_COPY.LOCATION}
            value={draft.location}
            autoComplete="street-address"
            placeholder={PROFILE_COPY.LOCATION_PLACEHOLDER}
            onChange={onFieldChange("location")}
          />
          <label className="flex flex-col gap-1.5" htmlFor="profile-bio">
            <span className={PROFILE_LABEL_CLASSES}>{PROFILE_COPY.BIO}</span>
            <textarea
              id="profile-bio"
              name="profile-bio"
              value={draft.bio}
              placeholder={PROFILE_COPY.BIO_PLACEHOLDER}
              onChange={onFieldChange("bio")}
              className={PROFILE_BIO_CLASSES}
            />
          </label>
        </div>
        {error ? (
          <p role="alert" className={PROFILE_ERROR_CLASSES}>
            {error}
          </p>
        ) : null}
        <button type="submit" className={`${PROFILE_BUTTON_CLASSES} self-start`}>
          {PROFILE_COPY.SAVE}
        </button>
      </div>
    </form>
  );
}
