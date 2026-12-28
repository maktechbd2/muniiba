import { LOGIN_COPY } from "../constants";

export function AuthDivider() {
  return (
    <div
      role="separator"
      aria-label={LOGIN_COPY.DIVIDER_TEXT}
      className="flex w-full items-center gap-4"
    >
      <div className="h-px flex-1 bg-[#ece8dd]" />
      <span className="shrink-0 text-[12px] font-medium leading-[16px] tracking-[0.24px] text-[#434843]">
        {LOGIN_COPY.DIVIDER_TEXT}
      </span>
      <div className="h-px flex-1 bg-[#ece8dd]" />
    </div>
  );
}
