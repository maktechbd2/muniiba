"use client";

import { create } from "zustand";
import {
  DEMO_PROFILE_FORM,
  DEMO_PROFILE_PASSWORD,
  DEMO_PROFILE_PREVIEW,
  type ProfileFormValues,
  type ProfilePreviewValues,
} from "./profile-data";
import { getProfileInitials } from "./profile-utils";

interface ProfileStoreState {
  form: ProfileFormValues;
  preview: ProfilePreviewValues;
  currentPassword: string;
  saveProfile: (form: ProfileFormValues) => void;
  changePassword: (nextPassword: string) => void;
  toggleFollow: () => void;
  reset: () => void;
}

const INITIAL_STATE = {
  form: DEMO_PROFILE_FORM,
  preview: DEMO_PROFILE_PREVIEW,
  currentPassword: DEMO_PROFILE_PASSWORD,
};

/** Keeps demo profile edits while the profile page stays in memory. */
export const useProfileStore = create<ProfileStoreState>((set) => ({
  ...INITIAL_STATE,
  saveProfile: (form) =>
    set((state) => ({
      form,
      preview: {
        ...state.preview,
        name: form.fullName.trim(),
        initials: getProfileInitials(form.fullName),
        bio: form.bio.trim() || state.preview.bio,
        location: form.location.trim() || state.preview.location,
      },
    })),
  changePassword: (nextPassword) => set({ currentPassword: nextPassword }),
  toggleFollow: () =>
    set((state) => ({
      preview: { ...state.preview, isFollowing: !state.preview.isFollowing },
    })),
  reset: () => set(INITIAL_STATE),
}));
