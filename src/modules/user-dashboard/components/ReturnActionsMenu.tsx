"use client";

import Image from "next/image";
import Link from "next/link";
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
import {
  buildDisputeDetailsPath,
  canCancelDispute,
  disputeDisplayId,
} from "../returns-utils";
import { useReturnMenu } from "../hooks/useReturnMenu";

interface ReturnActionsMenuProps {
  readonly dispute: DisputeRecord;
  readonly onCancel: (dispute: DisputeRecord) => void;
  readonly onDelete: (dispute: DisputeRecord) => void;
}

export function ReturnActionsMenu({
  dispute,
  onCancel,
  onDelete,
}: ReturnActionsMenuProps) {
  const { isOpen, setIsOpen, triggerRef, runAfterClose } = useReturnMenu();

  return (
    <DropdownMenu.Root open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DropdownMenu.Trigger
        ref={triggerRef}
        aria-label={`Actions for ${disputeDisplayId(dispute)}`}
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
        <DropdownMenu.Item asChild className={RETURNS_MENU_ITEM_CLASSES}>
          <Link href={buildDisputeDetailsPath(dispute.id)}>
            {RETURNS_COPY.VIEW_DETAILS}
          </Link>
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
