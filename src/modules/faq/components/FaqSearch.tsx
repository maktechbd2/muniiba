import type { RefObject } from "react";
import { Search } from "lucide-react";
import { FAQ_COPY, FAQ_ICON_STROKE, FAQ_IDS, FAQ_SEARCH } from "../constants";

export interface FaqSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly inputRef: RefObject<HTMLInputElement | null>;
}

/** The placeholder is darker than in Figma (70%) to keep 4.5:1 contrast. */
export function FaqSearch({ value, onChange, inputRef }: FaqSearchProps) {
  return (
    <div className="relative w-full rounded-[12px] bg-[#eff1ef] text-[#434844] shadow-[0_1px_1px_#0000000d] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#5e7563]">
      <Search
        aria-hidden="true"
        strokeWidth={FAQ_ICON_STROKE.SEARCH}
        className="pointer-events-none absolute top-1/2 left-[15px] size-[18px] -translate-y-1/2 sm:left-[19px]"
      />
      <input
        ref={inputRef}
        id={FAQ_IDS.SEARCH_INPUT}
        type="search"
        autoComplete="off"
        aria-label={FAQ_COPY.SEARCH_LABEL}
        placeholder={FAQ_COPY.SEARCH_PLACEHOLDER}
        maxLength={FAQ_SEARCH.MAX_LENGTH}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="block h-[52px] w-full cursor-text rounded-[12px] bg-transparent pr-[16px] pb-[1px] pl-[43px] text-[16px] leading-[20px] outline-none placeholder:text-[#434844cc] sm:h-[55px] sm:pr-[24px] sm:pl-[47px] sm:text-[15px] [&::-webkit-search-cancel-button]:cursor-pointer"
      />
    </div>
  );
}
