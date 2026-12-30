import { DashboardLogo } from "./DashboardLogo";
import { SidebarFooter, type SidebarFooterProps } from "./SidebarFooter";
import { SidebarNav } from "./SidebarNav";

export interface SidebarContentProps extends SidebarFooterProps {
  readonly onNavigate?: () => void;
}

export function SidebarContent({
  onNavigate,
  ...footerProps
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col gap-[clamp(8px,2dvh,20px)] py-[clamp(10px,2dvh,20px)] pr-[17px] pl-4">
      <div className="relative shrink-0 pb-[clamp(8px,1.6dvh,16px)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[#566a5a]">
        <DashboardLogo />
      </div>
      <SidebarNav onNavigate={onNavigate} />
      <SidebarFooter {...footerProps} />
    </div>
  );
}
