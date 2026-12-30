import { cn } from "@/shared/utils/cn";
import { FAQ_COPY, FAQ_IDS } from "../constants";
import type { UseFaqResult } from "../hooks/useFaq";
import {
  FAQ_SURFACE_CLASSES,
  FOCUS_RING_CLASSES,
  SERIF_HEADING_CLASSES,
} from "../styles";
import { formatResultCount } from "../utils";
import { FaqAccordionItem } from "./FaqAccordionItem";

type FaqListProps = Pick<UseFaqResult, "visibleItems" | "openId" | "toggle">;

export interface FaqQuestionsProps extends FaqListProps {
  readonly hasResults: boolean;
  readonly onClearSearch: () => void;
}

function QuestionsHeader() {
  return (
    <div className="flex flex-col items-center gap-[11.5px] pt-[6.5px] text-center">
      <p className="text-[11px] leading-[14px] font-semibold tracking-[0.1em] text-[#7d5637] uppercase">
        {FAQ_COPY.QUESTIONS_EYEBROW}
      </p>
      <h2
        id={FAQ_IDS.QUESTIONS_HEADING}
        className={cn(
          SERIF_HEADING_CLASSES,
          "text-[28px] sm:text-[32px] lg:text-[36px] lg:leading-[44px]"
        )}
      >
        {FAQ_COPY.QUESTIONS_HEADING}
      </h2>
    </div>
  );
}

function FaqList({ visibleItems, openId, toggle }: FaqListProps) {
  return (
    <ul className="flex flex-col gap-[12px] sm:gap-[16px]">
      {visibleItems.map((item) => (
        <FaqAccordionItem
          key={item.id}
          item={item}
          isOpen={item.id === openId}
          onToggle={toggle}
        />
      ))}
    </ul>
  );
}

function EmptyResults({ onClearSearch }: { readonly onClearSearch: () => void }) {
  return (
    <div
      className={cn(
        FAQ_SURFACE_CLASSES,
        "flex flex-col items-center gap-[8px] px-[16px] py-[32px] text-center sm:px-[24px] sm:py-[40px]"
      )}
    >
      <p className="text-[18px] leading-[26px] font-semibold text-[#0a1b13]">
        {FAQ_COPY.EMPTY_TITLE}
      </p>
      <p className="text-[15px] leading-[24px] text-[#434844]">
        {FAQ_COPY.EMPTY_BODY}
      </p>
      <button
        type="button"
        onClick={onClearSearch}
        className={cn(
          "mt-[8px] cursor-pointer rounded-[2px] bg-[#5e7563] px-[24px] py-[10px] text-[16px] leading-[24px] font-medium text-white transition-colors duration-200 hover:bg-[#4e6353]",
          FOCUS_RING_CLASSES
        )}
      >
        {FAQ_COPY.CLEAR_SEARCH}
      </button>
    </div>
  );
}

function QuestionsBody({ hasResults, onClearSearch, ...list }: FaqQuestionsProps) {
  return hasResults ? (
    <FaqList {...list} />
  ) : (
    <EmptyResults onClearSearch={onClearSearch} />
  );
}

function ResultStatus({ count }: { readonly count: number }) {
  return (
    <div role="status" className="sr-only">
      {formatResultCount(count)}
    </div>
  );
}

export function FaqQuestions(props: FaqQuestionsProps) {
  return (
    <section
      aria-labelledby={FAQ_IDS.QUESTIONS_HEADING}
      className="flex w-full max-w-[896px] flex-col gap-[24px] sm:gap-[40px]"
      data-node-id="80:5006"
    >
      <QuestionsHeader />
      <ResultStatus count={props.visibleItems.length} />
      <QuestionsBody {...props} />
    </section>
  );
}
