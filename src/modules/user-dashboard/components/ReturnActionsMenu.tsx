"use client";

import Image from "next/image";
import { DropdownMenu } from "radix-ui";
import {
  RETURNS_ASSETS,
  RETURNS_COPY,
  RETURNS_RULES,
  RETURNS_SIZES,
} from "../returns-constants";
import type { DisputeRecord } from "../returns-data";
import {
  RETURNS_MENU_CLASSES,
  RETURNS_MENU_ITEM_CLASSES,
  RETURNS_MENU_TRIGGER_CLASSES,
} from "../returns-styles";
import { canCancelDispute } from "../returns-utils";
import { useReturnMenu } from "../hooks/useReturnMenu";

interface ReturnActionsMenuProps {
  readonly dispute: DisputeRecord;
  readonly onView: (dispute: DisputeRecord) => void;
  readonly onCancel: (dispute: DisputeRecord) => void;
  readonly onDelete: (dispute: DisputeRecord) => void;
}

export function ReturnActionsMenu({
  dispute,
  onView,
  onCancel,
  onDelete,
}: ReturnActionsMenuProps) {
  const { isOpen, setIsOpen, triggerRef, runAfterClose } = useReturnMenu();

  return (
    <DropdownMenu.Root open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DropdownMenu.Trigger
        ref={triggerRef}
        aria-label={`Actions for ${dispute.id}`}
        className={RETURNS_MENU_TRIGGER_CLASSES}
      >
        <Image
          src={RETURNS_ASSETS.DOTS}
          alt=""
          width={RETURNS_SIZES.DOTS_PX}
          height={RETURNS_SIZES.DOTS_PX}
          unoptimized
          className="size-6"
        />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="end"
        sideOffset={RETURNS_RULES.MENU_OFFSET}
        collisionPadding={RETURNS_RULES.MENU_PADDING}
        className={RETURNS_MENU_CLASSES}
      >
        <DropdownMenu.Item
          className={RETURNS_MENU_ITEM_CLASSES}
          onSelect={() => runAfterClose(() => onView(dispute))}
        >
          {RETURNS_COPY.VIEW_DETAILS}
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className={RETURNS_MENU_ITEM_CLASSES}
          disabled={!canCancelDispute(dispute.status)}
          onSelect={() => runAfterClose(() => onCancel(dispute))}
        >
          {RETURNS_COPY.CANCEL}
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className={RETURNS_MENU_ITEM_CLASSES}
          onSelect={() => runAfterClose(() => onDelete(dispute))}
        >
          {RETURNS_COPY.DELETE}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
