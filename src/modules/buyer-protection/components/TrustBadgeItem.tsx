import type { TrustBadge } from "../types";

interface BadgeValueProps {
  readonly badge: TrustBadge;
}

function BadgeValue({ badge }: BadgeValueProps) {
  const { value, icon: Icon } = badge;

  if (!Icon) {
    return (
      <span className="font-[family-name:'Times_New_Roman','Liberation_Serif',serif] text-[22px] font-bold leading-[30px]">
        {value}
      </span>
    );
  }

  return (
    <>
      <Icon
        aria-hidden="true"
        className="size-[16px] shrink-0 self-center text-[#7d5637] sm:size-[17px]"
      />
      <span className="text-[16px] font-semibold leading-[24px]">{value}</span>
    </>
  );
}

export function TrustBadgeItem({ badge }: BadgeValueProps) {
  return (
    <li className="flex flex-col gap-[4px] sm:row-span-2 sm:grid sm:grid-rows-subgrid">
      <p className="flex items-baseline gap-[3px] self-baseline text-[#0a1b13]">
        <BadgeValue badge={badge} />
      </p>
      <p
        data-trust-label=""
        className="text-[11px] font-semibold leading-[14px] tracking-[0.05em] text-[#434844] uppercase"
      >
        {badge.label}
      </p>
    </li>
  );
}
