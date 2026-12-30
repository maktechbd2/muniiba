import { DashboardLogo } from "./DashboardLogo";
import { SidebarFooter, type SidebarFooterProps } from "./SidebarFooter";
import { SidebarNav } from "./SidebarNav";

export interface SidebarContentProps extends SidebarFooterProps {
  readonly pathname: string;
  readonly onNavigate?: () => void;
}

export function SidebarContent({
  pathname,
  onNavigate,
  ...footerProps
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col gap-5 py-5 pr-[17px] pl-4">
      <div className="relative shrink-0 pb-4 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[#566a5a]">
        <DashboardLogo />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-4">
        <SidebarNav pathname={pathname} onNavigate={onNavigate} />
        <SidebarFooter {...footerProps} />
      </div>
    </div>
  );
}
