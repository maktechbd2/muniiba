"use client";

import Image from "next/image";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import {
  PROMO_ASSETS,
  PROMO_COPY,
  PROMO_RULES,
  PROMO_SIZES,
} from "../promo-constants";
import type { PromoCodeRecord } from "../promo-data";
import {
  PROMO_MENU_CLASSES,
  PROMO_MENU_ITEM_CLASSES,
  PROMO_MENU_TRIGGER_CLASSES,
} from "../promo-styles";
import { buildPromoEditPath } from "../promo-utils";
import { usePromoMenu } from "../hooks/usePromoMenu";

interface PromoActionsMenuProps {
  readonly promo: PromoCodeRecord;
  readonly onView: (promo: PromoCodeRecord) => void;
  readonly onToggle: (promo: PromoCodeRecord) => void;
  readonly onDelete: (promo: PromoCodeRecord) => void;
}

export function PromoActionsMenu({
  promo,
  onView,
  onToggle,
  onDelete,
}: PromoActionsMenuProps) {
  const { isOpen, setIsOpen, triggerRef, runAfterClose } = usePromoMenu();
  const toggleLabel =
    promo.status === "disabled" ? PROMO_COPY.ENABLE : PROMO_COPY.DISABLE;

  return (
    <DropdownMenu.Root open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DropdownMenu.Trigger
        ref={triggerRef}
        aria-label={`Actions for ${promo.id}`}
        className={PROMO_MENU_TRIGGER_CLASSES}
      >
        <Image
          src={PROMO_ASSETS.DOTS}
          alt=""
          width={PROMO_SIZES.DOTS_PX}
          height={PROMO_SIZES.DOTS_PX}
          unoptimized
        />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="end"
        sideOffset={PROMO_RULES.MENU_OFFSET}
        collisionPadding={PROMO_RULES.MENU_PADDING}
        className={PROMO_MENU_CLASSES}
      >
        <DropdownMenu.Item
          className={PROMO_MENU_ITEM_CLASSES}
          onSelect={() => runAfterClose(() => onView(promo))}
        >
          {PROMO_COPY.VIEW_DETAILS}
        </DropdownMenu.Item>
        <DropdownMenu.Item asChild className={PROMO_MENU_ITEM_CLASSES}>
          <Link href={buildPromoEditPath(promo.id)}>{PROMO_COPY.EDIT}</Link>
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className={PROMO_MENU_ITEM_CLASSES}
          onSelect={() => runAfterClose(() => onToggle(promo))}
        >
          {toggleLabel}
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className={PROMO_MENU_ITEM_CLASSES}
          onSelect={() => runAfterClose(() => onDelete(promo))}
        >
          {PROMO_COPY.DELETE}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
