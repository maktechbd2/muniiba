"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DASHBOARD_IDS, DEMO_PROFILE, SHELL_COPY } from "../constants";
import { useLogout } from "../hooks/useLogout";
import { MobileDashboardNav } from "./MobileDashboardNav";
import { SidebarContent } from "./SidebarContent";

function SkipToContentLink() {
  return (
    <a
      href={`#${DASHBOARD_IDS.MAIN_CONTENT}`}
      className="sr-only z-50 cursor-pointer rounded-[6px] bg-white px-4 py-2 text-[14px] font-medium text-[#2f3d33] shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {SHELL_COPY.SKIP_TO_CONTENT}
    </a>
  );
}

export function DashboardShell({ children }: { readonly children: ReactNode }) {
  const pathname = usePathname();
  const { logout, isLoggingOut, errorMessage } = useLogout();
  const sidebarProps = {
    pathname,
    profile: DEMO_PROFILE,
    isLoggingOut,
    errorMessage,
    onLogout: logout,
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#f7f7f4] text-[#1e2621] lg:flex-row">
      <SkipToContentLink />
      <MobileDashboardNav {...sidebarProps} />
      <aside
        aria-label={SHELL_COPY.SIDEBAR_ARIA}
        className="hidden w-[260px] shrink-0 border-r border-[#e8ebf1] bg-[#2f3d33] lg:block xl:w-[280px]"
      >
        <div className="sticky top-0 h-dvh overflow-y-auto [scrollbar-color:#5e7563_transparent] [scrollbar-width:thin]">
          <SidebarContent {...sidebarProps} />
        </div>
      </aside>
      <main
        id={DASHBOARD_IDS.MAIN_CONTENT}
        className="min-w-0 flex-1 px-4 pt-6 pb-10 sm:px-6 sm:pt-8 xl:px-10 xl:pt-10"
      >
        <div className="mx-auto w-full max-w-[1560px]">{children}</div>
      </main>
    </div>
  );
}
