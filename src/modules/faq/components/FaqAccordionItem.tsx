import { Plus } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { FAQ_ICON_STROKE } from "../constants";
import { FAQ_SURFACE_CLASSES, FOCUS_RING_CLASSES } from "../styles";
import type { FaqItem } from "../types";
import { getFaqElementIds } from "../utils";
import { TextLines } from "./TextLines";

export interface FaqAccordionItemProps {
  readonly item: FaqItem;
  readonly isOpen: boolean;
  readonly onToggle: (id: string) => void;
}

interface AccordionPartProps {
  readonly item: FaqItem;
  readonly isOpen: boolean;
  readonly triggerId: string;
  readonly panelId: string;
}

/** Figma nudges the open icon 2px to the left. */
function ToggleIcon({ isOpen }: { readonly isOpen: boolean }) {
  return (
    <Plus
      aria-hidden="true"
      strokeWidth={FAQ_ICON_STROKE.TOGGLE}
      className={cn(
        "-mx-[3px] size-[18px] shrink-0 text-[#7d5637] transition-transform duration-200 motion-reduce:transition-none sm:-mx-[3.5px] sm:size-[20px]",
        isOpen && "-translate-x-[2px] rotate-45"
      )}
    />
  );
}

function AccordionTrigger({
  item,
  isOpen,
  triggerId,
  panelId,
  onToggle,
}: AccordionPartProps & Pick<FaqAccordionItemProps, "onToggle">) {
  return (
    <h3>
      <button
        id={triggerId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(item.id)}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-[16px] rounded-[8px] p-[16px] text-left text-[16px] leading-[24px] font-semibold tracking-[-0.005em] text-[#0a1b13] sm:p-[24px] sm:text-[18px] sm:leading-[26px]",
          FOCUS_RING_CLASSES
        )}
      >
        {item.question}
        <ToggleIcon isOpen={isOpen} />
      </button>
    </h3>
  );
}

function AccordionPanel({ item, isOpen, triggerId, panelId }: AccordionPartProps) {
  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={triggerId}
      hidden={!isOpen}
      className="px-[16px] pb-[16px] text-[15px] leading-[24px] text-[#434844] sm:px-[24px] sm:pb-[24px] md:px-[40px] lg:px-[72px]"
    >
      <p className="motion-safe:animate-in motion-safe:fade-in">
        <TextLines lines={item.answer} />
      </p>
    </div>
  );
}

export function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const ids = getFaqElementIds(item.id);

  return (
    <li className={FAQ_SURFACE_CLASSES}>
      <AccordionTrigger item={item} isOpen={isOpen} onToggle={onToggle} {...ids} />
      <AccordionPanel item={item} isOpen={isOpen} {...ids} />
    </li>
  );
}
