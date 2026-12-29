import { CircleCheck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { joinLines } from "../format";
import { BODY_CLASSES, CARD_CLASSES, SERIF_CLASSES } from "../styles";
import type { OrderGroup, WrappedText } from "../types";
import { IconTile } from "./IconTile";
import { TextLines } from "./TextLines";

export interface OrderColumnProps {
  readonly group: OrderGroup;
}

/** Small screens keep the tick beside the first line of longer paragraphs. */
function OrderRule({ rule }: { readonly rule: WrappedText }) {
  return (
    <li className="flex items-start gap-[12px] 2xl:items-center 2xl:gap-[10px]">
      <CircleCheck
        aria-hidden="true"
        className="mt-[4px] size-[18px] shrink-0 text-[#7d5637] sm:mt-[5px] sm:size-[20px] min-[90rem]:mt-[6px] 2xl:-ml-[2px] 2xl:mt-[2px]"
      />
      <p className={BODY_CLASSES}>
        <TextLines lines={rule} />
      </p>
    </li>
  );
}

function OrderHeader({ group }: OrderColumnProps) {
  return (
    <div className="flex items-center gap-[12px]">
      <IconTile icon={group.icon} variant="order" />
      <h3
        id={group.id}
        className={cn(
          SERIF_CLASSES,
          "text-[22px] font-bold leading-[1.25] text-[#1c1b1b] sm:text-[26px] xl:text-[28px]"
        )}
      >
        {group.title}
      </h3>
    </div>
  );
}

function OrderRules({ group }: OrderColumnProps) {
  return (
    <ul aria-labelledby={group.id} className="flex flex-col gap-[16px]">
      {group.rules.map((rule) => (
        <OrderRule key={joinLines(rule)} rule={rule} />
      ))}
    </ul>
  );
}

export function OrderColumn({ group }: OrderColumnProps) {
  return (
    <div
      data-guideline-card
      className={cn(
        CARD_CLASSES,
        "flex flex-col gap-[20px] bg-[#f5f2e9] p-[20px] sm:p-[32px] xl:gap-[24px] xl:p-[40px]"
      )}
    >
      <OrderHeader group={group} />
      <OrderRules group={group} />
    </div>
  );
}
