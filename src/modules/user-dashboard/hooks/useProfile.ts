"use client";

import {
  useCallback,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { PROFILE_COPY, PROFILE_RULES } from "../profile-constants";
import type { ProfileFormValues } from "../profile-data";
import { useProfileStore } from "../profile-store";
import {
  validatePasswordChange,
  validateProfileForm,
} from "../profile-utils";

export function useProfile() {
  const form = useProfileStore((state) => state.form);
  const preview = useProfileStore((state) => state.preview);
  const storedPassword = useProfileStore((state) => state.currentPassword);
  const saveProfile = useProfileStore((state) => state.saveProfile);
  const changePassword = useProfileStore((state) => state.changePassword);
  const toggleFollow = useProfileStore((state) => state.toggleFollow);
  const [draft, setDraft] = useState<ProfileFormValues>(form);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const changeField = useCallback(
    (field: keyof ProfileFormValues) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const limit =
          field === "bio"
            ? PROFILE_RULES.BIO_MAX_LENGTH
            : field === "fullName"
              ? PROFILE_RULES.NAME_MAX_LENGTH
              : undefined;
        const value = limit
          ? event.target.value.slice(0, limit)
          : event.target.value;
        setDraft((current) => ({ ...current, [field]: value }));
        setProfileError(null);
      },
    []
  );

  const submitProfile = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const error = validateProfileForm(draft);
      if (error) {
        setProfileError(error);
        return;
      }
      saveProfile({
        ...draft,
        fullName: draft.fullName.trim(),
        email: draft.email.trim(),
        phone: draft.phone.trim(),
        location: draft.location.trim(),
        bio: draft.bio.trim(),
      });
      setAnnouncement(PROFILE_COPY.SAVED);
    },
    [draft, saveProfile]
  );

  const submitPassword = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const error = validatePasswordChange({
        currentPassword,
        storedPassword,
        nextPassword,
        confirmPassword,
      });
      if (error) {
        setPasswordError(error);
        return;
      }
      changePassword(nextPassword);
      setCurrentPassword("");
      setNextPassword("");
      setConfirmPassword("");
      setPasswordError(null);
      setAnnouncement(PROFILE_COPY.PASSWORD_SAVED);
    },
    [
      changePassword,
      confirmPassword,
      currentPassword,
      nextPassword,
      storedPassword,
    ]
  );

  return {
    draft,
    preview,
    profileError,
    currentPassword,
    nextPassword,
    confirmPassword,
    passwordError,
    announcement,
    changeField,
    setCurrentPassword: (value: string) => {
      setCurrentPassword(value);
      setPasswordError(null);
    },
    setNextPassword: (value: string) => {
      setNextPassword(value);
      setPasswordError(null);
    },
    setConfirmPassword: (value: string) => {
      setConfirmPassword(value);
      setPasswordError(null);
    },
    submitProfile,
    submitPassword,
    toggleFollow,
  };
}
