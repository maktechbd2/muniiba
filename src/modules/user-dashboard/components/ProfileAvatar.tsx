import { PROFILE_AVATAR_CLASSES } from "../profile-styles";

export function ProfileAvatar({
  initials,
}: {
  readonly initials: string;
}) {
  return (
    <div aria-hidden className={PROFILE_AVATAR_CLASSES}>
      {initials}
    </div>
  );
}
