import { DESKTOP_LINE_CLASSES } from "../styles";
import type { Protection } from "../types";

interface ProtectionCardProps {
  readonly protection: Protection;
}

function ClosingLine({ text }: { readonly text: string }) {
  return (
    <span className={DESKTOP_LINE_CLASSES}>{` ${text}`}</span>
  );
}

function ProtectionSummary({ protection }: ProtectionCardProps) {
  const { title, description, closingLine, icon: Icon } = protection;
  return (
    <div className="flex flex-col items-start gap-[16px] xl:gap-[20px]">
      <span className="flex size-[44px] items-center justify-center rounded-[12px] bg-[#f6f3f2] text-[#7d5637] xl:size-[48px]">
        <Icon aria-hidden="true" className="size-[22px] xl:size-[24px]" />
      </span>
      <h3 className="font-[family-name:var(--font-playfair)] text-[21px] font-semibold leading-[28px] text-[#1c1b1b] xl:text-[22px] xl:leading-[30px]">
        {title}
      </h3>
      <p className="text-[16px] leading-[22px] text-[#434844]">
        {description}
        {closingLine ? <ClosingLine text={closingLine} /> : null}
      </p>
    </div>
  );
}

function ProtectionAssurance({ protection }: ProtectionCardProps) {
  const { assurance, assuranceIcon: Icon } = protection;
  return (
    <p className="flex items-center gap-[7px] pt-[24px] text-[16px] leading-[24px] text-[#434844] xl:pt-[40px]">
      <Icon
        aria-hidden="true"
        className="size-[15px] shrink-0 text-[#7d5637] xl:size-[16px]"
      />
      {assurance}
    </p>
  );
}

export function ProtectionCard({ protection }: ProtectionCardProps) {
  return (
    <li className="flex flex-col justify-between rounded-[4px] bg-[#eff1ef] p-[24px] shadow-[0_1px_1px_#0000000d] sm:p-[32px] lg:max-xl:p-[24px] min-[90rem]:p-[40px]">
      <ProtectionSummary protection={protection} />
      <ProtectionAssurance protection={protection} />
    </li>
  );
}
