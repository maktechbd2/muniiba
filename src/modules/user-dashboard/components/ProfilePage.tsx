"use client";

import { PROFILE_COPY, PROFILE_IDS } from "../profile-constants";
import { useProfile } from "../hooks/useProfile";
import { ProfileForm } from "./ProfileForm";
import { ProfilePreview } from "./ProfilePreview";
import { ProfileSecurity } from "./ProfileSecurity";

export function ProfilePage() {
  const state = useProfile();

  return (
    <div className="@container flex flex-col">
      <h1 id={PROFILE_IDS.HEADING} className="sr-only">
        {PROFILE_COPY.HEADING}
      </h1>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_342px] xl:items-start">
        <ProfileForm
          draft={state.draft}
          initials={state.preview.initials}
          error={state.profileError}
          onFieldChange={state.changeField}
          onSubmit={state.submitProfile}
        />
        <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
          <ProfilePreview
            preview={state.preview}
            onFollow={state.toggleFollow}
          />
        </div>
        <ProfileSecurity
          currentPassword={state.currentPassword}
          nextPassword={state.nextPassword}
          confirmPassword={state.confirmPassword}
          error={state.passwordError}
          onCurrentChange={state.setCurrentPassword}
          onNextChange={state.setNextPassword}
          onConfirmChange={state.setConfirmPassword}
          onSubmit={state.submitPassword}
        />
      </div>
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
    </div>
  );
}
