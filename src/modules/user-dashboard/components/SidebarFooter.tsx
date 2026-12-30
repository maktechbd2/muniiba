import Image from "next/image";
import { LogOut } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_ICON, DASHBOARD_SIZES, SHELL_COPY } from "../constants";
import { ICON_CLASSES, POPPINS_CLASSES, SIDEBAR_FOCUS_CLASSES } from "../styles";
import type { DashboardProfile } from "../types";

function ProfileCard({ profile }: { readonly profile: DashboardProfile }) {
  return (
    <div className="flex items-center gap-[clamp(12px,2dvh,20px)] rounded-[8px] bg-[#34483a] p-[clamp(6px,1dvh,10px)]">
      <Image
        src={profile.avatarSrc}
        alt=""
        width={DASHBOARD_SIZES.AVATAR_PX}
        height={DASHBOARD_SIZES.AVATAR_PX}
        className="size-[clamp(36px,5dvh,50px)] shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-col gap-[2px]">
        <p
          className={cn(
            POPPINS_CLASSES,
            "truncate text-[clamp(14px,2dvh,16px)] font-medium leading-[normal] text-[#f3efe4] capitalize"
          )}
        >
          {profile.name}
        </p>
        <p className="font-[family-name:var(--font-roboto)] text-[clamp(12px,1.8dvh,14px)] leading-[clamp(16px,2.2dvh,22px)] text-[#b5c0b7]">
          {profile.roleLabel}
        </p>
      </div>
    </div>
  );
}

export interface SidebarFooterProps {
  readonly profile: DashboardProfile;
  readonly isLoggingOut: boolean;
  readonly errorMessage: string | null;
  readonly onLogout: () => void;
}

export function SidebarFooter({
  profile,
  isLoggingOut,
  errorMessage,
  onLogout,
}: SidebarFooterProps) {
  return (
    <div className="flex shrink-0 flex-col gap-[clamp(4px,1.6dvh,16px)] border-t border-[#6f7370] pt-[clamp(8px,2.4dvh,24px)]">
      <ProfileCard profile={profile} />
      <button
        type="button"
        disabled={isLoggingOut}
        onClick={onLogout}
        className={cn(
          POPPINS_CLASSES,
          SIDEBAR_FOCUS_CLASSES,
          "flex w-full cursor-pointer items-center gap-2 rounded-[6px] px-4 py-[clamp(4px,0.9dvh,9px)] text-[clamp(14px,2dvh,16px)] leading-[22.4px] text-[#ff8585] transition-colors duration-200 hover:bg-[#34483a] disabled:cursor-wait"
        )}
      >
        <LogOut
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className={ICON_CLASSES}
        />
        {isLoggingOut ? SHELL_COPY.LOGGING_OUT_CTA : SHELL_COPY.LOGOUT_CTA}
      </button>
      {errorMessage && (
        <p role="alert" className="px-4 text-[13px] text-[#ff8585]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
