"use client";

import { Minus, Plus, Trash2, type LucideIcon } from "lucide-react";
import { CART_COPY } from "../constants";
import { formatCartQuantity } from "../utils";

const FOCUS_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e7563]";

interface StepButtonProps {
  readonly label: string;
  readonly icon: LucideIcon;
  readonly isEnabled: boolean;
  readonly onClick: () => void;
}

function StepButton({ label, icon: Icon, isEnabled, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isEnabled}
      aria-label={label}
      className={`flex size-[32px] cursor-pointer items-center justify-center rounded text-[#191c1f] transition-colors hover:bg-[#eff1ef] disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_CLASSES}`}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-[16px] shrink-0"
      />
    </button>
  );
}

export interface CartQuantityControlsProps {
  readonly itemName: string;
  readonly quantity: number;
  readonly canDecrease: boolean;
  readonly canIncrease: boolean;
  readonly onDecrease: () => void;
  readonly onIncrease: () => void;
  readonly onRemove: () => void;
}

export function CartQuantityControls({
  itemName,
  quantity,
  canDecrease,
  canIncrease,
  onDecrease,
  onIncrease,
  onRemove,
}: CartQuantityControlsProps) {
  return (
    <div className="flex shrink-0 items-center gap-[12px]">
      <div className="flex h-[44px] w-[104px] items-center justify-between rounded-[3px] border border-[#e4e7e9] bg-white px-[3px] min-[375px]:w-[148px] min-[375px]:px-[11px]">
        <StepButton
          label={`${CART_COPY.DECREASE_PREFIX} ${itemName}`}
          icon={Minus}
          isEnabled={canDecrease}
          onClick={onDecrease}
        />
        <span className="font-[family-name:var(--font-public-sans)] text-[16px] leading-[24px] text-[#475156] select-none">
          {formatCartQuantity(quantity)}
        </span>
        <StepButton
          label={`${CART_COPY.INCREASE_PREFIX} ${itemName}`}
          icon={Plus}
          isEnabled={canIncrease}
          onClick={onIncrease}
        />
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`${CART_COPY.REMOVE_PREFIX} ${itemName} ${CART_COPY.REMOVE_SUFFIX}`}
        className={`flex size-[32px] cursor-pointer items-center justify-center rounded text-black transition-colors hover:bg-[#fbeaea] hover:text-[#b42318] ${FOCUS_CLASSES}`}
      >
        <Trash2
          aria-hidden="true"
          strokeWidth={2}
          className="size-[22px] shrink-0 sm:size-[24px]"
        />
      </button>
    </div>
  );
}
